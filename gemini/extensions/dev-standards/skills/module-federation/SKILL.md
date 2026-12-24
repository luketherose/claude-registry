---
name: module-federation
description: "This skill should be used when building or reviewing micro frontends on Module Federation 2.0 (@module-federation/enhanced, webpack 5, Rspack or Rsbuild): a host shell that loads remotes at runtime, a shared component library exposed as a remote and consumed by every micro frontend, React 18 and the design-system package kept as singletons, remote URLs versioned by major and read from per-environment config, the async bootstrap boundary, mf-manifest.json, federated types, and failure handling when a remote does not load. Trigger phrases: \"set up module federation\", \"share React between micro frontends\", \"shared component library for the micro frontends\", \"version the remote URL\", \"Shared module is not available for eager consumption\", \"Invalid hook call after federating\". For React component patterns use react-expert; for the Kubernetes manifests that serve the bundles use gke-manifest-generation."
---

# Module Federation

Build micro frontends on Module Federation 2.0: one host (the shell) that loads
remotes at runtime, a shared component library exposed as a remote, one copy of React
for the whole page, and remote URLs that carry their major version. API names and
defaults come from the official docs (module-federation.io and webpack.js.org); check
the docs of the installed version before relying on an option.

## Reference stack

- `@module-federation/enhanced` on webpack 5 or Rspack; Rsbuild through
  `@module-federation/rsbuild-plugin`
- React 18.3 and TypeScript 5
- Runtime API from `@module-federation/enhanced/runtime`

---

## Roles

| Role | What it is | Exposes | Consumes |
|---|---|---|---|
| Host (shell) | The page the user opens: layout, top-level routing, authentication | Nothing, as a rule | Feature remotes and the shared library |
| Feature remote | One micro frontend per business area | Its root component and route tree | The shared library |
| Shared library | A remote holding the common components (layout pieces, tables, form fields, dialogs, status badges) | Each component under a stable name | Nothing but shared packages |
| Shared package | An npm dependency listed under `shared` (React, the router, the design system) | Not exposed: deduplicated at runtime | |

A shared component library exposed as a remote is updated for every consumer at once,
without rebuilding them. That is its value and its risk: a breaking change reaches every
micro frontend on the next page load. Version its URL by major (see Remote URL
versioning) so a consumer moves to a new major on purpose. Keep it a remote even when
there is only one micro frontend today: the second one then needs no refactoring.

The alternative, publishing the library as an npm package, pins the version per
consumer at build time. Choose it when consumers must not change without a rebuild.

---

## Plugin configuration

Webpack 5 (Rspack: the same options, imported from `@module-federation/enhanced/rspack`).

```js
// shared component library (remote)
const { ModuleFederationPlugin } = require('@module-federation/enhanced/webpack');
const deps = require('./package.json').dependencies;

module.exports = {
  // ...
  plugins: [
    new ModuleFederationPlugin({
      name: 'ui_shared',
      filename: 'remoteEntry.js',
      manifest: true,
      exposes: {
        './Button': './src/components/Button',
        './DataTable': './src/components/DataTable',
        './PageLayout': './src/components/PageLayout',
      },
      shared: {
        react: { singleton: true, requiredVersion: deps.react },
        'react-dom': { singleton: true, requiredVersion: deps['react-dom'] },
      },
    }),
  ],
};
```

```js
// host (shell): no remote URL at build time, they are registered at runtime
const { ModuleFederationPlugin } = require('@module-federation/enhanced/webpack');
const deps = require('./package.json').dependencies;

module.exports = {
  // ...
  plugins: [
    new ModuleFederationPlugin({
      name: 'shell',
      remotes: {},
      shared: {
        react: { singleton: true, requiredVersion: deps.react },
        'react-dom': { singleton: true, requiredVersion: deps['react-dom'] },
        'react-router-dom': { singleton: true, requiredVersion: deps['react-router-dom'] },
      },
    }),
  ],
};
```

- `name` is the container name: letters, digits and underscores, unique across the page.
- `exposes` keys are the public contract of the remote. Expose components, never
  internal paths, and keep the names stable.
- `manifest: true` emits `mf-manifest.json` (and `mf-stats.json`). The option has no
  default, so set it on every remote.

---

## Shared dependencies

| Option | Meaning |
|---|---|
| `singleton` | Only one version of the package in the share scope; when versions differ, the higher one is loaded |
| `requiredVersion` | The version range this app needs; a lower loaded version gives a console warning |
| `strictVersion` | Documented by webpack: turns the version mismatch into a runtime error instead of a warning. Defaults to `false` for a singleton |
| `eager` | Bundles the package into the entry file and loads it at once. Avoid it (next section) |
| `import: false` | The app ships no fallback copy; some other container must provide the package |
| `shareScope` | Name of the share scope, `default` unless you need isolation |

Rules:

- Share as singletons every package that keeps module-level state or React context:
  `react`, `react-dom`, the router (`react-router-dom` when remotes render routes inside
  the shell's router), the design-system package, the state or query client the shell
  provides. Two copies of React on one page give "Invalid hook call"; two copies of a
  context provider give components that silently read an empty context.
- Take `requiredVersion` from `package.json`, never hand-written.
- One major version of React across host and remotes. React 17 and 18 cannot share a
  singleton.
- When host and remotes declare different versions of a shared singleton, align every
  app on the highest one. The runtime already loads the highest version and only warns
  the app that asked for less, so the warning is a defect to fix, not noise. Set
  `strictVersion: true` on React if the team wants the mismatch to fail loudly.
- Do not share everything. Small stateless utilities can be bundled in each app.

---

## Async boundary instead of eager

The entry of every container must reach shared packages asynchronously, or the page
fails with "Shared module is not available for eager consumption". The fix webpack
recommends is a bootstrap file:

```js
// src/index.js
import('./bootstrap');
```

```tsx
// src/bootstrap.tsx
import { createRoot } from 'react-dom/client';
import { App } from './App';

createRoot(document.getElementById('root')!).render(<App />);
```

`eager: true` also removes the error, but it puts the package in the entry file and
downloads every provided and fallback copy on every load. Use it only on a package the
entry needs synchronously before anything else runs.

---

## Remotes resolved at runtime

The shell knows no remote URL at build time. It reads them from configuration served
with it, one file per environment, written at deploy time (from the Helm values or a
ConfigMap), and registers them before the first `loadRemote`. Promoting a build from one
environment to the next changes the configuration, never the bundle.

```ts
// src/federation/registerRemotes.ts
import { registerRemotes } from '@module-federation/enhanced/runtime';

type RemoteConfig = { name: string; entry: string };

export async function registerRemotesFromConfig(): Promise<void> {
  const response = await fetch('/config/remotes.json', { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Remote configuration not available: ${response.status}`);
  }
  const remotes: RemoteConfig[] = await response.json();
  registerRemotes(remotes);
}
```

```json
[
  { "name": "ui_shared", "entry": "https://static.example.com/ui-shared/v2/mf-manifest.json" },
  { "name": "orders", "entry": "https://static.example.com/orders/v1/mf-manifest.json" }
]
```

```tsx
// src/bootstrap.tsx
import { createRoot } from 'react-dom/client';
import { registerRemotesFromConfig } from './federation/registerRemotes';
import { App } from './App';

registerRemotesFromConfig()
  .then(() => createRoot(document.getElementById('root')!).render(<App />))
  .catch((error) => {
    console.error(error);
    document.getElementById('root')!.textContent = 'The application could not start.';
  });
```

- With the build plugin in place, call `registerRemotes` and `loadRemote` directly. In a
  page built without it, create the instance with `createInstance` and call the same
  methods on it. The docs mark `init` "use with caution"; prefer these.
- `registerRemotes(list, { force: true })` replaces a remote already registered. Use it
  only to switch versions deliberately, never on every navigation.
- Point `entry` at `mf-manifest.json` rather than `remoteEntry.js`. The manifest lists
  the remote's exposed modules, its shared packages with their versions, and the assets
  each exposed module needs, which the runtime uses to preload them.

---

## Loading a remote component

```tsx
// src/federation/remoteComponent.tsx
import { lazy, type ComponentType } from 'react';
import { loadRemote } from '@module-federation/enhanced/runtime';

export function remoteComponent<P extends object>(id: string) {
  return lazy(async () => {
    const mod = await loadRemote<{ default: ComponentType<P> }>(id);
    if (!mod) {
      throw new Error(`Remote module ${id} did not load`);
    }
    return mod;
  });
}

export const OrderList = remoteComponent<{ status?: string }>('orders/OrderList');
```

```tsx
<RemoteErrorBoundary fallback={<RemoteUnavailable area="Orders" />}>
  <Suspense fallback={<PageSkeleton />}>
    <OrderList status="OPEN" />
  </Suspense>
</RemoteErrorBoundary>
```

- A remote that does not load must never take the shell down: wrap every mount point in
  an error boundary with a fallback the user understands.
- For one policy across all remotes (logging, a fallback module), register a runtime
  plugin with the `errorLoadRemote` hook; what it returns is used in place of the module.
- Treat an empty result from `loadRemote` as a failure, as above.

---

## Remote URL versioning

```
https://<static-host>/<remote-name>/v<major>/mf-manifest.json
https://<static-host>/<remote-name>/v<major>/<content-hashed assets>
```

- The major version is in the path. A breaking change to an exposed module (a removed or
  renamed export, a removed or retyped prop, a new required context provider) publishes
  under a new major path.
- Minor and patch releases overwrite the same major path; consumers get them on the next
  page load.
- The previous major stays deployed until no environment's configuration points at it.
- Content-hashed assets get a long cache lifetime. `mf-manifest.json` and
  `remoteEntry.js` are served with `Cache-Control: no-cache`, because they name the
  hashed files of the current release.
- Each remote keeps a changelog of its exposed modules; the major bump is decided there.

---

## Types across containers

The `dts` option is on by default: the remote's build produces `@mf-types.zip` and the
consumer's build pulls it into `@mf-types`. Types are not loaded in production. A build
that cannot reach the remotes cannot pull their types, so decide where CI takes them
from: published with the remote, or `consumeTypes: false` in that build and the type
check run where the remotes are reachable.

---

## Boundaries between micro frontends

- The shell owns top-level routing; each remote owns the routes under its base path.
- Communication goes through props at the mount point, the URL, or browser events with
  a typed payload. No remote reads another remote's store.
- The shell owns authentication and passes what the remote needs (a token getter, the
  user's roles) as props or through a shared context provided by a singleton package.
- Remote styles are scoped (CSS modules or a prefix per remote); global styles of the
  design system are loaded once, by the shell.

---

## Checklist

- [ ] `react`, `react-dom`, the router and the design-system package are shared
      singletons in every container, with `requiredVersion` from `package.json`
- [ ] One major version of React on the page; no version warnings in the console
- [ ] Every container starts through `import('./bootstrap')`; no `eager` without a reason
- [ ] The shell has no remote URL in its bundle; remotes are registered from
      per-environment configuration
- [ ] Remote entries point at `mf-manifest.json` under a `/v<major>/` path
- [ ] `manifest: true` on every remote
- [ ] An error boundary with a fallback around every remote mount point
- [ ] Exposed module names are stable and listed in the remote's changelog

## Related skills

- `react-expert`: component, hook and Suspense patterns inside each micro frontend
- `unicredit-design-system`: on UniCredit projects, the component library every micro
  frontend uses, shared as a singleton
- `gke-manifest-generation`: the container and ConfigMap that serve each bundle and its
  remote configuration

## References

- Module Federation docs: https://module-federation.io (configure/shared,
  configure/manifest, configure/dts, guide/runtime/runtime-api, guide/runtime/runtime-hooks)
- Webpack Module Federation concepts and troubleshooting:
  https://webpack.js.org/concepts/module-federation/
