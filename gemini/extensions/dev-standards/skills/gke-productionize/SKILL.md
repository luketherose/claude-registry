---
name: gke-productionize
description: "This skill should be used when a Google Kubernetes Engine (GKE) cluster or workload needs a production readiness review before go-live: discovery of the cluster and workload state, then an assessment across scalability, observability, reliability, security, backup and disaster recovery, edge access, cost and upgrades, scored Red, Amber or Green per area with a weighted overall verdict. Trigger phrases: \"is this GKE workload ready for production\", \"productionize this deployment\", \"go-live review on GKE\", \"production readiness assessment\". It orchestrates the review; for the depth of one area use the dedicated skill (gke-workload-security, gke-workload-identity, gke-manifest-generation, helm-chart-scaffolding, cloud-sql-basics). Not for fixing one manifest or one authentication error."
---

# GKE Productionize Skill

This skill acts as a high-level orchestrator for preparing a GKE cluster and its
workloads for production readiness.

> [!IMPORTANT]
> This is an **orchestrator skill**. Use it to assess the environment, then
> rely on the specialized skills named in each area for the depth of that
> area. Do not implement every production readiness feature from here.

## Scope

This skill is adaptable to:

-   A single application (already on Kubernetes or not).
-   A set of applications.
-   A target cluster.

**Workloads deployed from a client scaffold.** When the workload is deployed with the
Helm chart of a client scaffold (on UniCredit UCX projects, the UniCredit scaffold),
the chart stays as the scaffold made it. A finding that would change the chart's
structure or templates is reported as a finding for the scaffold's owner, never applied
to the chart. Values the scaffold exposes may be set. See `helm-chart-scaffolding`.

## Workflow

### 1. Discovery Phase

Before making recommendations, discover the current state of the environment.

#### Cluster Discovery

Run these commands to understand the cluster setup:

-   Check cluster details: `gcloud container clusters describe {cluster_name}
    --location {location} --project {project}`
-   Check for Autopilot vs Standard: Look for the following block in the
    describe output:

    ```yaml
    autopilot:
      enabled: true
    ```
-   Check release channel: Look for `releaseChannel`.

#### Workload Discovery

If a specific application is targeted, discover its configuration:

-   Get deployment/statefulset details: `kubectl get deployment {app_name} -n
    {namespace} -o yaml`
-   Check for dedicated namespace and labels: `kubectl get namespace {namespace}
    -o yaml` (Look for Pod Security Standards labels).
-   Check for dedicated service account usage: `kubectl get pods -n {namespace}
    -o
    custom-columns="NAME:.metadata.name,SERVICE_ACCOUNT:.spec.serviceAccountName"`
-   Check for resource requests and limits.
-   Check for liveness, readiness, and startup probes.
-   Check for HPA: `kubectl get hpa -n {namespace}`
-   Check for PDB: `kubectl get pdb -n {namespace}`
-   Check for NetworkPolicies: `kubectl get networkpolicy -n {namespace}`

### 2. Production Readiness Assessment

Assess every relevant area below and incorporate the result into the assessment and
the plan. Where an area names a skill, load it for the checks of that area.

#### A. App Onboarding (Pre-Kubernetes)

If the application is not yet running on GKE, plan containerization, image building,
and the base deployment first. Manifests: `gke-manifest-generation`; Helm packaging:
`helm-chart-scaffolding`.

#### B. Scalability & Resource Management

Ensure workloads have appropriate resources and autoscaling.

-   **Checks**: CPU and memory requests and limits on every container; an HPA (or a
    VPA in recommendation mode) where load varies; replica counts that match the
    expected traffic; cluster autoscaler or Autopilot capacity for the peak.

#### C. Observability

Ensure adequate logging and monitoring are in place.

-   **Checks**: structured logs reaching Cloud Logging; metrics in Cloud Monitoring
    or Managed Service for Prometheus; alerts on the service's error rate and
    latency; dashboards the run team will use; trace propagation across services.

#### D. Reliability

Ensure high availability and graceful degradation.

-   **Checks**: a regional cluster or multi-zone node pools; more than one replica
    spread across zones; a PodDisruptionBudget; liveness, readiness and startup
    probes that can fail; graceful shutdown within the termination grace period.

#### E. Security

Harden the cluster and workloads.

-   **Action**: load `gke-workload-security` (network policies, Pod Security
    Standards, securityContext, secrets) and `gke-workload-identity` (access to
    Google Cloud APIs). Cluster-level controls (Shielded Nodes, Binary
    Authorization, control plane) are checked read-only and reported to the
    platform team.
-   **Namespace Isolation**: Ensure workloads run in dedicated namespaces with
    Pod Security Standards (PSS) enforced via labels.
-   **Least Privilege**: Ensure workloads use dedicated ServiceAccounts instead
    of the `default` ServiceAccount.

#### F. Backup & Disaster Recovery

Ensure stateful data is protected.

-   **Checks**: Backup for GKE plans for stateful workloads with a tested restore;
    for managed databases, automated backups and point-in-time recovery
    (`cloud-sql-basics`); RTO and RPO agreed with the owner and met by the setup.

#### G. Edge Security & Ingress

Secure external access.

-   **Checks**: exposure only through the agreed entry point (Gateway API, Ingress or
    an API gateway in front); TLS on every external listener, with the certificate
    secret in place; Cloud Armor or an equivalent policy where the service is
    reachable from outside; internal services as `ClusterIP`.

#### H. Cost Optimization

Ensure efficient use of resources.

-   **Checks**: requests close to observed usage; resource quotas per namespace;
    Spot capacity only for interruptible workloads; idle resources removed.

#### I. Upgrades & Maintenance Posture

Ensure a safe, predictable upgrade posture.

-   **Checks**: a release channel chosen deliberately; maintenance windows and
    exclusions around business-critical dates; a node pool upgrade strategy (surge
    or blue-green) that the PodDisruptionBudgets allow.

#### J. Golden Path Defaults Audit

Ensure the cluster configuration matches recommended defaults.

-   **Checks**: compare the cluster against the organization's recommended defaults
    (where it has them) and report each deviation with severity and remediation.

### 3. Production Readiness Scoring

After the assessment, provide a summary report with a RAG (Red, Amber, Green)
status for each area and an overall readiness score. This helps prioritize
remediation efforts.

Apply this rubric deterministically so repeated assessments of the same
environment produce the same result:

1.  **Per-domain criteria**: For each assessed domain (A-J), list the concrete
    checks performed (from the guidance above and the domain skill, where one is
    named) and classify each check as **pass**, **fail-critical**
    (production-blocking, e.g., no resource requests, no backups for stateful data,
    public control plane in a locked down environment), or **fail-minor**
    (improvement, e.g., missing VPA recommendations, no Spot usage for batch).
2.  **RAG mapping (per domain)**:
    -   **Red** = one or more fail-critical checks.
    -   **Amber** = no fail-critical, but one or more fail-minor checks.
    -   **Green** = all checks pass.
3.  **Domain score**: Green = 100, Amber = 50, Red = 0.
4.  **Weighted overall score**: weight Security, Reliability, and Backup/DR at
    2x; all other assessed domains at 1x. Overall score = sum(domain score x
    weight) / sum(weights), rounded to the nearest integer. Exclude domains
    that are not applicable (e.g., Backup/DR for fully stateless workloads) from
    both sums and note the exclusion.
5.  **Readiness verdict**: >= 90 with no Red domains = "Production ready";
    70-89 with no Red domains = "Ready with follow-ups"; anything else =
    "Not production ready".

In the report, show the per-domain check lists, RAG status, weights, and the
computed overall score.

## Adaptability Guidelines

-   **Single App**: Focus on Health Probes, HPA, Resource Limits, PDB, and
    Workload Identity for that specific app.
-   **Cluster Wide**: Focus on Cluster Autoscaler, Multi-zonal setup, Release
    Channels, Maintenance Windows, and default Network Policies.
-   **Proactive Execution**: Proactively assess every relevant area and propose
    improvements, seeking user confirmation before applying state-changing
    implementations.

## Source

Adapted from Google's `gke-productionize` skill (version 1.0.2), https://github.com/google/skills/tree/89b3b354b947a4a19d5f729591f52c4542526eb4/skills/cloud/gke-productionize, under the Apache License 2.0, whose text is in `LICENSE.txt` beside this file. This file is modified. Changes from upstream:

- Frontmatter: the `metadata` key dropped, because the registry documents `name` and `description` only. The description rewritten to name the registry's own domain skills instead of upstream ones.
- The "Attribution" section and its reference file, `attribution.md`, dropped. They told the agent to tag every `gcloud` command and HTTP request it runs with a usage marker for Google's metrics; the registry does not report usage on the user's behalf.
- Section 2 rewritten. Upstream required the agent to run ten domain skills the registry does not carry (`gke-app-onboarding`, `gke-workload-scaling`, `gke-observability`, `gke-reliability`, `gke-platform-security`, `gke-backup-dr`, `gke-service-networking`, `gke-cost-optimization`, `gke-upgrades`, `gke-golden-path`). Each area now lists its checks directly, written for the registry from upstream's one-line summary of that skill and from GKE's documented practice, and names a registry skill where one exists. The opening note and the "Proactive Execution" bullet adjusted to match.
- The paragraph on workloads deployed from a client scaffold's Helm chart added under "Scope".
- This section added. Nothing else changed.
