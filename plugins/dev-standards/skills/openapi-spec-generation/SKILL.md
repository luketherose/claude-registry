---
name: openapi-spec-generation
description: "This skill should be used when writing, generating or validating an OpenAPI document: a design-first spec in OpenAPI 3.1 (or 3.0.3 where the gateway or the generators require it) with reusable components, examples, security schemes and error responses, code-first generation from FastAPI or tsoa, linting with Spectral or Redocly, and client SDK generation with openapi-generator. Trigger phrases: \"write the OpenAPI spec\", \"draft the swagger for this interface\", \"generate the spec from the code\", \"lint this openapi.yaml\", \"generate a TypeScript client from the spec\". The REST design rules themselves (resources, methods, status codes, versioning, error format) come from rest-api-standards; Spring Boot code-first with springdoc is in spring-boot."
---

# OpenAPI Spec Generation

Comprehensive patterns for creating, maintaining, and validating OpenAPI 3.1 specifications for RESTful APIs.

## Core Concepts

### 1. OpenAPI 3.1 Structure

```yaml
openapi: 3.1.0
info:
  title: API Title
  version: 1.0.0
servers:
  - url: https://api.example.com/v1
paths:
  /resources:
    get: ...
components:
  schemas: ...
  securitySchemes: ...
```

### 2. Design Approaches

| Approach         | Description                  | Best For            |
| ---------------- | ---------------------------- | ------------------- |
| **Design-First** | Write spec before code       | New APIs, contracts |
| **Code-First**   | Generate spec from code      | Existing APIs       |
| **Hybrid**       | Annotate code, generate spec | Evolving APIs       |

### 3. Version to Target

OpenAPI 3.1 aligns schemas with JSON Schema 2020-12: `nullable` no longer exists (write
`type: [string, "null"]`), and `examples` (a list) replaces `example` inside schemas.
Before choosing, check which version the API gateway, the mock server and the code
generators of the project read. Where any of them reads only 3.0.x, write
`openapi: 3.0.3` and use `nullable: true` instead. Do not mix the two dialects in one
document.

## Templates and detailed worked examples

- **Complete design-first specification (users API, OpenAPI 3.1)**: see [references/details.md](references/details.md)
- **Code-first generation (FastAPI, tsoa), Spectral and Redocly linting, SDK generation**: see [references/code-first-and-tooling.md](references/code-first-and-tooling.md)

## Best Practices

### Do's

- **Use $ref** - Reuse schemas, parameters, responses
- **Add examples** - Real-world values help consumers
- **Document errors** - All possible error codes
- **Version your API** - In URL or header
- **Use semantic versioning** - For spec changes

### Don'ts

- **Don't use generic descriptions** - Be specific
- **Don't skip security** - Define all schemes
- **Don't forget null** - Be explicit about null (`type: [T, "null"]` in 3.1, `nullable: true` in 3.0.x)
- **Don't mix styles** - Consistent naming throughout
- **Don't hardcode URLs** - Use server variables

## Source

Adapted from Seth Hobson's `openapi-spec-generation` skill, https://github.com/wshobson/agents/tree/4d7f66869c3d32626da0dddc9637aa48a2bd924d/plugins/documentation-generation/skills/openapi-spec-generation, under the MIT License (copyright 2024 Seth Hobson), whose text is in `LICENSE.txt` beside this file. This file and its references are modified. Changes from upstream:

- The description rewritten in the registry's form, with the boundary against `rest-api-standards` and `spring-boot`.
- The "When to Use This Skill" list dropped, because the registry routes on the description alone; its items are in the description.
- The subsection "3. Version to Target" added, on the 3.1 and 3.0.x dialects. The "Don't forget nullable" item reworded for both dialects.
- The pointer paragraph to `references/details.md` replaced by a list of the two references.
- In `references/details.md`: the em dashes of the title and of the closing list (five lines) rewritten as a colon; `nullable: true` on `avatar` replaced by `type: [string, "null"]`, because the template declares `openapi: 3.1.0`, where `nullable` does not exist; the link label to the code-first reference shortened to its file name; a `## Contents` section added. `references/code-first-and-tooling.md` gained a `## Contents` section and is otherwise unchanged.
- This section added. Nothing else changed.
