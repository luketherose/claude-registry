---
name: gke-workload-security
description: "This skill should be used when hardening the workloads of a Google Kubernetes Engine (GKE) namespace: default-deny NetworkPolicies and Dataplane V2 network policy logging, Pod Security Standards labels and the pod and container securityContext, GKE Sandbox (gVisor) for untrusted pods, Secret Manager secrets mounted through the CSI driver, and a read-only check of the cluster's security posture. Trigger phrases: \"harden this GKE namespace\", \"default deny network policy\", \"restricted pod security standard\", \"mount Secret Manager secrets in the pod\", \"run this pod in gVisor\". For Workload Identity bindings and authentication errors use gke-workload-identity; for writing the Deployment and Service manifests use gke-manifest-generation; for a go-live review across every area use gke-productionize. Cluster-level controls (RBAC, Binary Authorization, Shielded Nodes, the control plane) are out of scope."
---

# GKE Workload Security

Workflows and best practices for securing GKE workloads: a read-only check of the
cluster's security posture, Workload Identity, network policies, node and pod isolation,
Pod Security Standards and secret mounting.

For Workload Identity IAM and KSA/GSA bindings, and for any Pod that cannot authenticate
to Google Cloud APIs, use `gke-workload-identity`. Cluster-level security flags
(`--database-encryption-key`, `--security-posture`, RBAC, Shielded Nodes, Binary
Authorization) belong to the platform team and are not changed from here.

## Workflows

### 1. Security posture check

Read the cluster's security settings before changing a workload. The check is read-only.

**Prerequisites:** `gcloud` CLI authenticated, with read access to the cluster.

```bash
gcloud container clusters describe <cluster-name> \
    --location <location> --project <project-id> \
    --format="yaml(workloadIdentityConfig,networkPolicy,networkConfig.datapathProvider,shieldedNodes,binaryAuthorization,privateClusterConfig.enablePrivateNodes)"
```

| Field | Expected |
|---|---|
| `workloadIdentityConfig.workloadPool` | `<project-id>.svc.id.goog` (Workload Identity enabled) |
| `networkPolicy.enabled` or `networkConfig.datapathProvider` | `true`, or `ADVANCED_DATAPATH` (Dataplane V2 enforces policies natively) |
| `shieldedNodes.enabled` | `true` |
| `binaryAuthorization.evaluationMode` | set and not `DISABLED` |
| `privateClusterConfig.enablePrivateNodes` | `true` |

Report each finding with the field and value that supports it. A finding at cluster
level is handed to the platform team, not fixed from the workload.

### 2. Configure Workload Identity

Workload Identity allows Kubernetes Service Accounts (KSAs) to impersonate
Google Service Accounts (GSAs). Use this method when workloads require a
dedicated GSA to access Google Cloud APIs; for most workloads, direct IAM
principal binding (covered in the `gke-workload-identity` skill) is the
recommended method.

**Steps:**

1.  **Create Namespace and KSA:**

    ```bash
    kubectl create namespace workload-identity-test-ns
    kubectl create serviceaccount <ksa-name> \
        --namespace workload-identity-test-ns
    ```

2.  **Bind KSA to GSA:**

    ```bash
    gcloud iam service-accounts add-iam-policy-binding <gsa-name>@<project-id>.iam.gserviceaccount.com \
        --role roles/iam.workloadIdentityUser \
        --member "serviceAccount:<project-id>.svc.id.goog[workload-identity-test-ns/<ksa-name>]"
    ```

3.  **Annotate KSA:**

    ```bash
    kubectl annotate serviceaccount <ksa-name> \
        --namespace workload-identity-test-ns \
        iam.gke.io/gcp-service-account=<gsa-name>@<project-id>.iam.gserviceaccount.com
    ```

4.  **Verify with a test Pod.** Save the manifest below as
    `workload-identity-pod.yaml`, replace `<ksa-name>`, then apply it:

    ```bash
    kubectl apply -f workload-identity-pod.yaml -n workload-identity-test-ns
    ```

    ```yaml
    apiVersion: v1
    kind: Pod
    metadata:
      name: workload-identity-test
      namespace: workload-identity-test-ns
    spec:
      serviceAccountName: <ksa-name> # Replace with your KSA name
      automountServiceAccountToken: false
      containers:
        - image: gcr.io/google.com/cloudsdktool/cloud-sdk@sha256:0d19f566f418b8aa0109eba1d04db88e36e88d09559267b4559982d07c685a0b
          name: workload-identity-test
          command:
            - "sleep"
            - "infinity"
          livenessProbe:
            exec:
              command:
                - true
            initialDelaySeconds: 5
            periodSeconds: 5
          readinessProbe:
            exec:
              command:
                - true
            initialDelaySeconds: 5
            periodSeconds: 5
          imagePullPolicy: Always
          resources:
            requests:
              cpu: 100m
              memory: 128Mi
            limits:
              cpu: 100m
              memory: 128Mi
          securityContext:
            allowPrivilegeEscalation: false
            capabilities:
              drop:
                - ALL
            readOnlyRootFilesystem: true
      nodeSelector:
        iam.gke.io/gke-metadata-server-enabled: "true"
      securityContext:
        runAsNonRoot: true
        runAsUser: 65532
        seccompProfile:
          type: RuntimeDefault
    ```

### 3. Implement Network Policies

Control traffic flow between Pods using Network Policies. By default, all
traffic is allowed.

**Enable Network Policy Enforcement:**

```bash
gcloud container clusters update <cluster-name> \
    --update-addons=NetworkPolicy=ENABLED \
    --region <region>
```

> [!NOTE] If your cluster uses Dataplane V2 (`--enable-dataplane-v2`), Network
> Policy enforcement is built-in and this step is not required (and may fail).

**Apply Default Deny Policy:** Isolate namespaces by denying all ingress and
egress traffic by default. Save the manifest as `default-deny-netpol.yaml` and
replace `<target-namespace>` with the namespace you want to isolate.

```yaml
kind: NetworkPolicy
apiVersion: networking.k8s.io/v1
metadata:
  # checkov:skip=CKV_K8S_39:Default deny all intentionally matches all pods
  name: default-deny-all
spec:
  podSelector: {}
  policyTypes:
    - Ingress
    - Egress
```

```bash
kubectl apply -f default-deny-netpol.yaml -n <target-namespace>
```

A default-deny egress policy also blocks DNS and the GKE metadata server: add the
allow rules the workload needs (see `gke-workload-identity`, Step 5, for the metadata
server addresses and ports).

### 4. GKE Sandbox (gVisor) Pod Isolation

Run untrusted workloads in a sandbox for extra kernel isolation. *(Note:
Enabling Shielded Nodes (`--enable-shielded-nodes`) and GKE Sandbox
(`--enable-gke-sandbox`) at the cluster control plane level are platform-level
actions, outside this skill.)*

**Run a Sandboxed Pod:** Add `runtimeClassName: gvisor` to your Pod spec:

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: sandboxed-pod
spec:
  runtimeClassName: gvisor
  containers:
  - name: app
    image: nginx
```

### 5. Pod Security Standards

Enforce security policies on namespaces using labels.

**Enforce Restricted Profile:**

```bash
kubectl label --overwrite ns <namespace> \
    pod-security.kubernetes.io/enforce=restricted \
    pod-security.kubernetes.io/enforce-version=latest
```

> [!NOTE] Using `latest` ensures you use the policies corresponding to the
> cluster's current version. You can pin it to a specific version (e.g.,
> `v1.30`) to lock down the namespace to policies of a specific release.

### 6. Secret Manager Integration (CSI Driver)

Mount secrets from Google Cloud Secret Manager directly as volumes in your pods.

**Prerequisites**: Secret Manager CSI driver must be enabled on the cluster.

**Example SecretProviderClass:**

```yaml
apiVersion: secrets-store.csi.x-k8s.io/v1
kind: SecretProviderClass
metadata:
  name: my-secret-provider
spec:
  provider: gcp
  parameters:
    secrets: |
      - resourceName: "projects/<project-id>/secrets/my-secret/versions/latest"
        fileName: "my-secret-file"
```

**Example Pod Spec excerpt:**

```yaml
spec:
  containers:
    - name: my-app
      volumeMounts:
        - name: secrets-store-inline
          mountPath: "/mnt/secrets"
          readOnly: true
  volumes:
    - name: secrets-store-inline
      csi:
        driver: secrets-store.csi.k8s.io
        readOnly: true
        volumeAttributes:
          secretProviderClass: "my-secret-provider"
```

### 7. Enable Network Policy Logging

If using GKE Dataplane V2, you can log allowed and denied connections.

**Steps:**

1.  Configure the `NetworkLogging` custom resource.

**Example NetworkLogging Manifest:**

```yaml
apiVersion: networking.gke.io/v1alpha1
kind: NetworkLogging
metadata:
  name: default
spec:
  cluster:
    allow:
      log: true
      delegate: true
    deny:
      log: true
      delegate: true
```

This will log connection details to Cloud Logging.

## Best Practices

1.  **Least Privilege:** Always use Workload Identity with minimal IAM roles.
    Avoid using Node default service accounts.
2.  **Network Isolation:** Use Network Policies to restrict Pod-to-Pod
    communication. Enable Network Policy Logging for visibility.
3.  **Image Security:** Use Binary Authorization to ensure only trusted images
    are deployed.
4.  **Secret Management**: Use Secret Manager CSI driver instead of default
    Kubernetes secrets for sensitive data, unless the platform team provides the
    secrets as Kubernetes Secrets (a TLS secret for the ingress, for example): then
    use those as they are.
5.  **Pod Security**: Enforce `baseline` or `restricted` Pod Security Standards
    on all non-system namespaces.
6.  **Policy Enforcement**: Consider using **Policy Controller** (Gatekeeper) to
    enforce custom security and compliance policies across the cluster.

## Resources

-   [Workload Identity Federation for GKE](https://cloud.google.com/kubernetes-engine/docs/how-to/workload-identity)
-   [GKE Network Policies](https://cloud.google.com/kubernetes-engine/docs/how-to/network-policy)
-   [Pod Security Standards in GKE](https://cloud.google.com/kubernetes-engine/docs/how-to/podsecurityadmission)
-   [Google Secret Manager CSI Driver](https://cloud.google.com/secret-manager/docs/secret-manager-managed-csi-component)
-   [GKE Dataplane V2 Network Logging](https://cloud.google.com/kubernetes-engine/docs/how-to/network-policy-logging)

## Source

Adapted from Google's `gke-workload-security` skill (version 1.0.4), https://github.com/google/skills/tree/89b3b354b947a4a19d5f729591f52c4542526eb4/skills/cloud/gke-workload-security, under the Apache License 2.0, whose text is in `LICENSE.txt` beside this file. This file is modified. Changes from upstream:

- Frontmatter: the `metadata` key dropped, because the registry documents `name` and `description` only. The description rewritten to draw the boundary against `gke-workload-identity`, `gke-manifest-generation` and `gke-productionize`.
- The "Attribution" section and its reference file, `attribution.md`, dropped. They told the agent to tag every `gcloud` command and HTTP request it runs with a usage marker for Google's metrics; the registry does not report usage on the user's behalf.
- Workflow 1 rewritten. Upstream ran `scripts/audit_cluster.sh`, which is not copied because the registry carries no scripts in third-party skills; the same five checks are now a read-only `gcloud container clusters describe` with a table of expected values.
- The two files of `assets/` (`workload-identity-pod.yaml`, `default-deny-netpol.yaml`) inlined in Workflows 2 and 3, unchanged, with the commands adjusted to the saved file names. A note on default-deny egress, DNS and the metadata server added after the policy.
- Pointers to `gke-platform-security`, which the registry does not carry, rewritten as platform-team scope. The routing note merged into the introduction.
- Best practice 4 extended with the case of secrets the platform team provides as Kubernetes Secrets.
- This section added. Nothing else changed.
