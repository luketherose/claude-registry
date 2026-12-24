---
name: cloud-sql-basics
description: "This skill should be used when creating, configuring or connecting to a Cloud SQL instance on Google Cloud (PostgreSQL, MySQL or SQL Server): instances and databases with gcloud or Terraform, Enterprise and Enterprise Plus editions, high availability, read replicas and read pools, IAM database authentication and least-privilege roles, the Cloud SQL Auth Proxy and language connectors (Java JDBC socket factory included), SSL/TLS modes and server CAs, audit logging, backups and point-in-time recovery. Trigger phrases: \"create a Cloud SQL instance\", \"connect Spring Boot to Cloud SQL\", \"Cloud SQL Auth Proxy\", \"enable PITR on Cloud SQL\", \"IAM database authentication\". For SQL, schema design, indexes and Liquibase migrations use postgresql-expert; for JPA mapping use spring-data-jpa."
---

# Cloud SQL Basics

Cloud SQL is a fully managed relational database service for MySQL, PostgreSQL,
and SQL Server. It automates time-consuming tasks like patches, updates,
backups, and replicas, while providing high performance and availability for
your applications.

## Prerequisites

Ensure you have the necessary IAM permissions to create and manage Cloud SQL
instances. The **Cloud SQL Admin** (`roles/cloudsql.admin`) role provides full
access to Cloud SQL resources.

## Quick Start (PostgreSQL)

1.  **Enable the API:**
    
    ```bash
    gcloud services enable sqladmin.googleapis.com --quiet
    ```

2.  **Create an Instance:**
    
    ```bash
    gcloud sql instances create INSTANCE_NAME \
      --database-version=POSTGRES_18 \
      --edition=ENTERPRISE \
      --cpu=2 \
      --memory=7680MiB \
      --region=REGION \
      --quiet
    ```

3.  **Set a password for the default user:**

    Because this is a Cloud SQL for PostgreSQL instance, the default admin user
    is `postgres`:
    
    ```bash
    gcloud sql users set-password postgres \
      --instance=INSTANCE_NAME --password=PASSWORD \
      --quiet
    ```

4.  **Create a database:**
    
    ```bash
    gcloud sql databases create DATABASE_NAME \
      --instance=INSTANCE_NAME \
      --quiet
    ```

5.  **Get the instance connection name:**

    You need the instance connection name (which is formatted as
    `PROJECT_ID:REGION:INSTANCE_NAME`) to connect using the Cloud SQL Auth
    Proxy. Retrieve it with the following command:
    
    ```bash
    gcloud sql instances describe INSTANCE_NAME \
      --format="value(connectionName)" \
      --quiet
    ```

6.  **Connect to the instance:**

    The Cloud SQL Auth Proxy must be running to be able to connect to the
    instance. In a separate terminal, start the proxy using the connection name:
    
    ```bash
    ./cloud-sql-proxy INSTANCE_CONNECTION_NAME
    ```

    With the proxy running, connect using `psql` in another terminal:
    
    ```bash
    psql "host=127.0.0.1 port=5432 user=postgres dbname=DATABASE_NAME password=PASSWORD sslmode=disable"
    ```

## Reference Directory

-   [Core Concepts](references/core-concepts.md): Cloud SQL editions (Enterprise
    & Enterprise Plus), instance architecture, read pools, high availability (HA),
    and supported database engines.

-   [CLI Usage](references/cli-usage.md): Essential `gcloud sql` commands for
    instance, database, and user management.

-   [Client Libraries & Connectors](references/client-library-usage.md):
    Connecting to Cloud SQL using Python, Java, Node.js, and Go.

-   [Infrastructure as Code](references/iac-usage.md): Terraform
    configuration for instances, databases, and users.

-   [IAM & Security](references/iam-security.md): Predefined roles, SSL/TLS
    certificates, and Auth Proxy configuration.

-   [Disaster Recovery & Backups](references/dr-backups.md): Backup types,
    Point-in-Time Recovery (PITR), replicas, read pools comparison, and Enterprise Plus Advanced DR.

If you need product information not found in these references, read the Cloud SQL
documentation at https://cloud.google.com/sql/docs.

## Source

Adapted from Google's `cloud-sql-basics` skill (version 1.1.2), https://github.com/google/skills/tree/89b3b354b947a4a19d5f729591f52c4542526eb4/skills/cloud/cloud-sql-basics, under the Apache License 2.0, whose text is in `LICENSE.txt` beside this file. This file and its references are modified. Changes from upstream:

- Frontmatter: the `metadata` key dropped, because the registry documents `name` and `description` only. The description rewritten in the registry's form, with the boundary against `postgresql-expert` and `spring-data-jpa`.
- The "Attribution" section and its reference file, `attribution.md`, dropped. They told the agent to tag every `gcloud` command and HTTP request it runs with a usage marker for Google's metrics; the registry does not report usage on the user's behalf.
- The `mcp-usage.md` reference file and its entry dropped, and the closing pointer to the Developer Knowledge MCP server replaced by the documentation URL: the registry copies no skill that needs an MCP server at run time.
- `core-concepts.md`, `cli-usage.md`, `client-library-usage.md`, `iam-security.md` and `dr-backups.md` gained a `## Contents` section, because each runs past 100 lines.
- In `iam-security.md` the rows of the predefined roles table, which upstream broke across lines so the table stopped rendering after the second row, joined back into one line each, with the same words.
- This section added. Nothing else changed.
