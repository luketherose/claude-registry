---
name: helm-chart-scaffolding
description: "This skill should be used when creating, organizing or changing a Helm chart that packages a Kubernetes application: chart structure, Chart.yaml, values.yaml layout and per-environment values files, template helpers, conditional resources, dependencies, hooks, chart tests, linting and packaging. It also holds the rule for charts that come from a client scaffold: on UniCredit UCX projects the scaffold's Helm chart is used as it is, with only its values filled in. Trigger phrases: \"create a Helm chart\", \"add a values-prod.yaml\", \"helm template fails\", \"add an ingress to the chart\", \"fill in the scaffold's Helm values\". For the Kubernetes objects themselves (probes, securityContext, resources) use gke-manifest-generation; for a go-live review use gke-productionize."
---

# Helm Chart Scaffolding

Comprehensive guidance for creating, organizing, and managing Helm charts for packaging and deploying Kubernetes applications.

## Client scaffold charts: UniCredit UCX

On UniCredit UCX projects the Helm chart comes from the UniCredit project scaffold, and
the team works with it as it is. This rule wins over everything below.

- **Do not restructure or improve the chart.** Templates, helpers, the values layout,
  labels, names and the file structure stay exactly as the scaffold generated them, even
  where the practices in this skill differ. No renamed keys, no split or merged
  templates, no added helpers, no reformatting.
- **Change only what the scaffold expects the project to fill**: the values it exposes
  (image, resources, replicas, probe paths, environment variables, per-environment
  values files), in the files and places where the scaffold puts them.
- **A defect or a missing feature in the chart is reported, not patched.** Name the file
  and the line, and say what the scaffold owner would need to change.
- When it is unclear whether a chart came from a scaffold, ask before changing its
  structure.

The rest of this skill applies to charts the team owns outright.

## Purpose

This skill provides step-by-step instructions for building production-ready Helm charts, including chart structure, templating patterns, values management, and validation strategies.

## Detailed patterns and worked examples

- **Workflow from `helm create` to packaging, multi-environment values, hooks and the common template patterns**: see [references/details.md](references/details.md)
- **Chart directory layout, Chart.yaml fields, values.schema.json, helpers, dependencies, CRDs, versioning, hooks**: see [references/chart-structure.md](references/chart-structure.md)
- **Complete Chart.yaml and values.yaml templates**: see [references/templates.md](references/templates.md)

## Best Practices

1. **Use semantic versioning** for chart and app versions
2. **Document all values** in values.yaml with comments
3. **Use template helpers** for repeated logic
4. **Validate charts** before packaging
5. **Pin dependency versions** explicitly
6. **Use conditions** for optional resources
7. **Follow naming conventions** (lowercase, hyphens)
8. **Include NOTES.txt** with usage instructions
9. **Add labels** consistently using helpers
10. **Test installations** in all environments

## Troubleshooting

**Template rendering errors:**

```bash
helm template my-app ./my-app --debug
```

**Dependency issues:**

```bash
helm dependency update
helm dependency list
```

**Installation failures:**

```bash
helm install my-app ./my-app --dry-run --debug
kubectl get events --sort-by='.lastTimestamp'
```

**Validation before packaging:**

```bash
helm lint .
helm template test-release . > /dev/null
```

## Related Skills

- `gke-manifest-generation`: the Kubernetes objects a chart renders (probes, securityContext, resources, NetworkPolicies)
- `gke-productionize`: production readiness review of what the chart deploys

## Source

Adapted from Seth Hobson's `helm-chart-scaffolding` skill, https://github.com/wshobson/agents/tree/4d7f66869c3d32626da0dddc9637aa48a2bd924d/plugins/kubernetes-operations/skills/helm-chart-scaffolding, under the MIT License (copyright 2024 Seth Hobson), whose text is in `LICENSE.txt` beside this file. This file and its references are modified. Changes from upstream:

- The description rewritten in the registry's form, with the client scaffold rule and the boundary against `gke-manifest-generation` and `gke-productionize`.
- The section "Client scaffold charts: UniCredit UCX" added.
- The "When to Use This Skill" list dropped, because the registry routes on the description alone; its items are in the description.
- `scripts/validate-chart.sh` not copied, because the registry carries no scripts in third-party skills; its three commands (`helm lint`, `helm template`, the check for required values) are under "Troubleshooting" and in `references/details.md`.
- The two files of `assets/` (`Chart.yaml.template`, `values.yaml.template`) moved, unchanged, into `references/templates.md` under a short introduction, and the pointers to them updated.
- The pointer paragraph to `references/details.md` replaced by a list of the three references. "Related Skills" now names registry skills instead of `k8s-manifest-generator` and `gitops-workflow`, which the registry does not carry.
- In `references/details.md`, the em dash in the title rewritten as a colon, the pointer to the validation script removed, and a line on the client scaffold rule and a `## Contents` section added. In `references/chart-structure.md`, a `## Contents` section added and the hook weight note corrected: Helm accepts any integer weight as a string, not only -5 to 5.
- This section added. Nothing else changed.
