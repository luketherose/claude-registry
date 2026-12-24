---
name: apigee-proxy
description: "This skill should be used when designing or reviewing API exposure through Apigee X: deciding which APIs get a proxy at all (only those called by front ends, other applications or external partners, never service-to-service calls inside the platform), base paths with the major version, target servers per environment, the policy chain (authentication, spike arrest, quota, threat protection, CORS, OpenAPI validation, RFC 7807 faults), shared flows, API products and one app per consumer, and proxies delivered as code. It also holds the rule for UniCredit UCX projects, where the platform's APIGW_PROXY, TGS and SFW scaffolds are used as generated. Trigger phrases: \"does this API need an Apigee proxy\", \"design the Apigee proxy\", \"which policies on this proxy\", \"API product for this consumer\", \"expose the backend through the API gateway\". For the OpenAPI contract use openapi-spec-generation; for REST conventions rest-api-standards; for security inside the service springboot-security."
---

# Apigee Proxy

Decide what goes through Apigee X, then design each proxy so that it authenticates the
caller, protects the backend and returns errors in one format. The gateway is the door
for callers outside the platform; it is not the network between the platform's own
services.

---

## What gets a proxy

Expose through Apigee only an API that something outside the platform's workloads
calls:

| Caller | Through Apigee |
|---|---|
| A front end running in the user's browser | Yes |
| Another application of the organization, on another platform or cluster | Yes |
| An external partner or customer system | Yes |
| One of our own services calling another of ours in the same platform | No |
| An adapter or integration service called only by our own workloads | No |
| A workflow or orchestration engine's API used only by our services | No |

Internal calls go over the cluster network with service identity and NetworkPolicy, not
through the gateway. Routing them through Apigee adds latency and cost, exposes an
internal contract as if it were public, and makes the gateway a dependency of calls that
never needed it.

When one service has both kinds of operation, split the OpenAPI specs: the public spec
is the one the proxy implements, the internal spec is published only inside the
platform. A single spec served half through the gateway invites the internal half to
leak into the proxy.

---

## Proxy design

- **One proxy per public API**, matching one OpenAPI spec.
- **Base path** `/<domain>/<api>/v<major>`. The major version lives in the base path; a
  breaking change is a new proxy (or a new base path) deployed beside the old one.
- **Target** through a TargetServer per environment, referenced by name in the target
  endpoint. No host name in the bundle. TLS to the backend's ingress or internal load
  balancer.
- **Configuration per environment** in TargetServers, property sets and key value maps;
  secrets only in encrypted key value maps, never in the bundle or its repository.
- **Shared flows** for what every proxy repeats (authentication, threat protection,
  logging, the fault format), called with FlowCallout. A proxy does not copy them.

### Policy chain

| Stage | Policy | Purpose |
|---|---|---|
| Request PreFlow | `VerifyJWT` or `OAuthV2` (VerifyAccessToken) | Authenticate the user or the calling system |
| Request PreFlow | `VerifyAPIKey` | Identify the consuming app, for quota and analytics |
| Request PreFlow | `SpikeArrest` | Smooth bursts that would hurt the backend |
| Request PreFlow | `Quota` | Enforce the consumer's allowance from its API product |
| Request PreFlow | `JSONThreatProtection` | Reject oversized or deeply nested payloads |
| Request PreFlow | `OASValidation` | Reject requests that do not match the spec (check which OpenAPI version your Apigee release supports) |
| Request PreFlow | `CORS` | Browser callers only: allowed origins listed, never `*` with credentials |
| Response PostFlow | `AssignMessage` | Remove internal headers before the response leaves |
| Fault rules | `RaiseFault`, `AssignMessage` in `DefaultFaultRule` | Every error as `application/problem+json` (RFC 7807) |

- A browser cannot keep a secret. An API key in a front end only names the app; the
  authorization decision rests on the user's token, which the proxy validates.
- Propagate a correlation header (`traceparent` or the platform's own) to the target, and
  return it to the caller.
- The proxy does not hold business logic, does not transform payloads into another
  model, and does not call several backends to compose a response. That belongs in a
  service.

### API products and apps

- An API product groups the proxies and operations one class of consumer may call, with
  its quota.
- One developer app per consumer: each front end, each calling application, each
  partner. Keys, quota and revocation then act on one consumer at a time.
- The service behind the proxy still authorizes every request. The gateway is the first
  check, not the only one.

---

## Delivery

- Proxies and shared flows are code: a repository, a pipeline that packages and deploys
  the bundle (apigeecli or the Apigee Maven plugin), revisions promoted from one
  environment to the next without editing the bundle.
- Lint the bundle in CI (apigeelint) and run a smoke test after each deployment: one
  authorized call, one call without credentials, one call over quota.
- Undeploying a revision is the rollback; keep the previous one deployed until the new
  one has served traffic.

---

## Client scaffolds: UniCredit UCX

On UniCredit UCX projects the platform supplies the APIGW_PROXY, TGS and SFW scaffolds,
which generate the proxy bundle, its target configuration and its shared flows.

- Use them as generated. Do not restructure the bundle, rename policies or flows, add
  policies the scaffold does not foresee, or "improve" it.
- Change only the values the scaffold expects to be filled in.
- A defect in a scaffold is reported to the platform team, not patched in the generated
  bundle.
- When it is unclear whether something is a scaffold value or scaffold structure, ask
  before changing it.
- The scaffolds do not change what gets a proxy: the table in "What gets a proxy" still
  decides it.

The sections above on policies and delivery describe what to check in a review of a
scaffolded proxy and what to design where no scaffold exists; they are not instructions
to rewrite scaffold output.

---

## Checklist

- [ ] Every proxy has a caller outside the platform; no internal service sits behind one
- [ ] Public and internal operations are in separate OpenAPI specs
- [ ] Base path carries the major version
- [ ] Target host from a TargetServer, no host names or secrets in the bundle
- [ ] Authentication of the user or system, plus app identification, on every proxy
- [ ] SpikeArrest and Quota set; JSON threat protection on every body-accepting operation
- [ ] CORS only on proxies called from browsers, with explicit origins
- [ ] Errors as RFC 7807 problem details, internal headers stripped
- [ ] One developer app per consumer
- [ ] On UniCredit UCX projects, scaffold output unchanged apart from its expected values

## Related skills

- `openapi-spec-generation`: the spec each proxy implements
- `rest-api-standards`: URL, method, status code and error conventions behind the proxy
- `springboot-security`: authorization inside the service behind the proxy
- `gke-manifest-generation`: the ingress or internal load balancer the target points at

## References

- Apigee X documentation: https://cloud.google.com/apigee/docs
- Policy reference: https://cloud.google.com/apigee/docs/api-platform/reference/policies/reference-overview-policy
