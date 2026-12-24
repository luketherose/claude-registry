---
name: spring-boot
description: "This skill should be used when writing, extending or migrating a Spring Boot 4 application on Java 21 to 25, or migrating one from Boot 3 to 4: REST controllers with Problem Details errors and paged lists, Spring Data JPA with Liquibase, Spring Security 7, Jackson 3, RestClient and HTTP interfaces, test slices and Testcontainers with @ServiceConnection, Actuator probes and OpenTelemetry, Spring Framework 7 retry and concurrency limits, Kubernetes deployment and hexagonal packaging. It holds the Boot 4 starter names, renamed packages and removed APIs. Trigger phrases: \"Spring Boot 4\", \"migrate to Boot 4\", \"add an endpoint to the Spring service\", \"which starter in Boot 4\", \"Testcontainers ServiceConnection\". House rules come first from java-spring-standards; for layering decisions use spring-architecture, for JPA tuning spring-data-jpa, for SQL and migrations postgresql-expert, for a security review springboot-security."
---

# Spring Boot Skill

Enterprise Spring Boot 4.x development with focus on clean architecture and production-ready code,
on Java 21 to 25 (Java 25 for new projects; see `java-modern` for the language choices).

## House Rules Win

This skill is a Spring Boot 4 reference. The team's standards come first:

- Where `java-spring-standards` states a rule (package layout, test naming, coverage floor,
  Lombok policy, approved dependencies, formatting), that rule wins over the templates here.
- **Liquibase is the only migration tool.** Flyway is not used, even where an example
  elsewhere suggests it. Changelog conventions are in `postgresql-expert`; the Boot wiring
  is in `references/data.md`.
- On a project generated from a client scaffold (on UniCredit UCX projects, the UniCredit
  scaffold), the scaffold's structure, build files and Helm chart stay as they are; see
  `helm-chart-scaffolding`.

## Core Workflow

1. **Analyze** - Understand requirements, identify service boundaries, APIs, data models
2. **Design** - Find or ask for the architecture decision (layering: `spring-architecture`; `style: hexagonal`: `references/architecture.md`), plan the architecture, confirm the design before coding
3. **Implement** - Build with constructor injection and layered architecture (`style: hexagonal`: `references/architecture.md`); for a relational database, write Liquibase changesets alongside entities (`ddl-auto: validate`)
4. **Secure** - Add Spring Security, OAuth2, method security; verify tests pass
5. **Test** - Write unit, integration tests; run `./mvnw clean verify` and confirm all pass, with integration tests running (not skipped)
6. **Deploy** - Configure health checks via Actuator; validate `/actuator/health` returns UP and `/actuator/info` shows `build.version`

## Quick Start Templates

### Entity
```java
@Entity
@Table(name = "products")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    private String name;

    @DecimalMin("0.0")
    private BigDecimal price;

    // Getters/Setters (no Lombok)
}
```

### Repository
```java
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByNameContainingIgnoreCase(String name);
}
```

### Service
```java
@Service
@Transactional(readOnly = true)
public class ProductService {
    private final ProductRepository repo;

    public ProductService(ProductRepository repo) {
        this.repo = repo;
    }

    public List<ProductResponse> search(String name) {
        return repo.findByNameContainingIgnoreCase(name).stream()
            .map(ProductResponse::from)
            .toList();
    }

    @Transactional
    public ProductResponse create(ProductRequest request) {
        var product = new Product();
        product.setName(request.name());
        product.setPrice(request.price());
        return ProductResponse.from(repo.save(product));
    }
}
```

### REST Controller
```java
@RestController
@RequestMapping("/api/v1/products")
@Validated
public class ProductController {
    private final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    @GetMapping
    public List<ProductResponse> search(@RequestParam(defaultValue = "") String name) {
        return service.search(name);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ProductResponse create(@Valid @RequestBody ProductRequest request) {
        return service.create(request);
    }
}
```

### DTOs (Records)
```java
public record ProductRequest(
    @NotBlank String name,
    @DecimalMin("0.0") BigDecimal price
) {}

public record ProductResponse(Long id, String name, BigDecimal price) {
    public static ProductResponse from(Product product) {
        return new ProductResponse(product.getId(), product.getName(), product.getPrice());
    }
}
```

### Global Exception Handler (Problem Details)
```java
@RestControllerAdvice
public class ApiExceptionHandler extends ResponseEntityExceptionHandler {

    public record FieldMessage(String field, String code, String message) {}

    @Override
    protected ResponseEntity<Object> handleMethodArgumentNotValid(MethodArgumentNotValidException ex, HttpHeaders headers,
                                                                  HttpStatusCode status, WebRequest request) {
        ex.getBody().setProperty("errors", ex.getFieldErrors().stream()
                .map(e -> new FieldMessage(e.getField(), code(e.getCode()), e.getDefaultMessage()))
                .toList());
        return super.handleMethodArgumentNotValid(ex, headers, status, request);
    }

    private static String code(String constraint) {
        return switch (constraint) {
            case "NotBlank", "NotNull" -> "required";
            case null, default -> "invalid";
        };
    }

    @ExceptionHandler
    ProblemDetail handleOptimisticLock(ObjectOptimisticLockingFailureException ex) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, "Record was changed by someone else; reload and retry");
    }

    @ExceptionHandler
    ProblemDetail handleUnexpected(Exception ex) {
        logger.error("Unexpected error", ex);
        return ProblemDetail.forStatusAndDetail(HttpStatus.INTERNAL_SERVER_ERROR, "Unexpected server error");
    }
}
```
Every error is RFC 9457 Problem Details with field errors in `errors: [{field, code, message}]`. Full handler (unique constraints, bad sort, documented codes): `references/web.md`.

### Test Slice
```java
@WebMvcTest(ProductController.class)
class ProductControllerTest {
    private final MockMvc mockMvc;
    @MockitoBean ProductService service;

    ProductControllerTest(MockMvc mockMvc) {
        this.mockMvc = mockMvc;
    }

    @Test
    void createProduct_validRequest_returns201() throws Exception {
        var response = new ProductResponse(1L, "Widget", new BigDecimal("10.00"));
        when(service.create(any())).thenReturn(response);

        mockMvc.perform(post("/api/v1/products")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"name":"Widget","price":10.0}
                    """))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.name").value("Widget"));
    }
}
```

## Spring Boot 4 Starters

Starter names changed in Boot 4. Never generate the old names:

| Boot 3 (do not use) | Boot 4 |
|---------------------|--------|
| `spring-boot-starter-web` | `spring-boot-starter-webmvc` |
| `spring-boot-starter-aop` | `spring-boot-starter-aspectj` (only for `org.aspectj.lang.annotation` usage) |
| `spring-boot-starter-oauth2-*` | `spring-boot-starter-security-oauth2-*` |
| `liquibase-core` alone | `spring-boot-starter-liquibase` |
| manual `micrometer-tracing-bridge-otel` + OTLP exporter | `spring-boot-starter-opentelemetry` (`management.opentelemetry.tracing.export.otlp.*`) |
| `spring-boot-starter-test` only | plus `spring-boot-starter-<technology>-test` per technology (e.g. `-webmvc-test`) |

Spring Retry is no longer in Boot's dependency management: use Spring Framework's retry support, or declare an explicit version.

## Reference Guide

Load detailed patterns based on context:

| Topic | Reference | When to Load |
|-------|-----------|-------------|
| Web/REST | [references/web.md](references/web.md) | Controllers, paged lists, validation, PUT and `version`, Problem Details (RFC 9457) with `errors[]`, RestClient, CORS |
| Data Access | [references/data.md](references/data.md) | JPA, repositories, specifications, transactions, auditing, projections, Liquibase wiring |
| Security | [references/security.md](references/security.md) | Spring Security 7, OAuth2, JWT, method security, SSL bundles |
| Cloud/Config | [references/cloud.md](references/cloud.md) | Config server, discovery, retry/concurrency limit, OTLP tracing, Actuator probes, Kubernetes, virtual threads, HTTP interfaces, GraalVM native, images |
| Testing | [references/testing.md](references/testing.md) | Boot 4 test imports, unit, integration, slice tests, Testcontainers @ServiceConnection |
| Hexagonal (DDD / Clean Architecture) | [references/architecture.md](references/architecture.md) | Only when `style: hexagonal`: packages, dependency rules, ports and adapters, separate JPA entity, tests per layer, ArchUnit |

## Constraints

### MUST DO
- Constructor injection (no field injection)
- `@Valid` on all request bodies
- `@Transactional` for multi-step writes
- `@Transactional(readOnly = true)` for reads
- Type-safe config with `@ConfigurationProperties`
- Global exception handling with `@RestControllerAdvice`
- Externalize secrets (use env vars, not properties files)
- Liquibase changelogs + `ddl-auto: validate` when persisting to a relational database
- Errors as Problem Details; list endpoints return `PagedModel`
- Permit `/actuator/health/**` so the liveness and readiness probes work behind security
- **When a UI or a generated client consumes the API**: the contract rules in `references/web.md` (required fields, documented error codes, JavaScript-compatible patterns)

### MUST NOT DO
- `@Autowired` anywhere, including test classes (constructor injection)
- Skip input validation on endpoints
- Mix blocking and reactive code
- Store secrets in application.properties
- Use deprecated Spring Boot 2.x/3.x patterns
- Hardcode URLs, credentials, environment values
- Use `ddl-auto: update`/`create` outside tests, or edit an already-applied changeset
- Return `Page`/`PageImpl` from a controller, or put `@EnableSpringDataWebSupport` on the application class (`@WebMvcTest` registers it twice)
- Put `@ApiResponse` on controller methods (springdoc 3 then drops the success response; use an `OpenApiCustomizer`)
- Return an exception's message from the catch-all handler

### Spring Boot 4 / Spring Data 4 Notes
- `PropertyReferenceException` and `TypeInformation` moved to `org.springframework.data.core`
- `@MockBean`/`@SpyBean` are removed: use `@MockitoBean`/`@MockitoSpyBean`
- `@WebMvcTest` creates no repositories: every repository a controller injects needs a `@MockitoBean` in its test
- Jackson 3: Boot auto-configures a `JsonMapper` from `tools.jackson.databind`; Jackson annotations keep `com.fasterxml.jackson.annotation`
- Build with `./mvnw clean verify`: classes compiled by the IDE in `target` can hide `javac` errors

## Architecture Patterns

Structure and layering below are for layered CRUD, the default style. A project whose `CLAUDE.md` / `AGENTS.md` says `style: hexagonal` follows `references/architecture.md`. CQRS and Event Sourcing are not covered by this skill.

**Project Structure:**
```
src/main/java/com/example/app/
├── controller/     # REST endpoints
├── service/        # Business logic
├── repository/     # Data access
├── model/          # Entities
├── dto/            # Request/Response DTOs
├── config/         # Configuration
└── exception/      # Custom exceptions + handler
```

**Layering:**
- Controller → Service → Repository
- Controller handles HTTP, validation
- Service handles business logic, transactions
- Repository handles data persistence

**Clean Architecture Principles:**
- Domain models independent of frameworks
- Use case driven design
- Dependency inversion (interfaces)
- Clear boundaries between layers

## Common Annotations

| Annotation | Purpose |
|------------|---------|
| `@RestController` | REST controller (combines @Controller + @ResponseBody) |
| `@Service` | Business logic component |
| `@Repository` | Data access component |
| `@Transactional` | Transaction management |
| `@Valid` | Trigger validation |
| `@ConfigurationProperties` | Bind properties to class |
| `@EnableMethodSecurity` | Enable method security |

## Reactive WebFlux Endpoint

```java
@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {
    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @GetMapping("/{id}")
    public Mono<ResponseEntity<OrderDto>> getOrder(@PathVariable UUID id) {
        return orderService.findById(id)
                .map(ResponseEntity::ok)
                .defaultIfEmpty(ResponseEntity.notFound().build());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Mono<OrderDto> createOrder(@Valid @RequestBody CreateOrderRequest request) {
        return orderService.create(request);
    }
}
```

## Spring Security JWT

```java
@Configuration
@EnableMethodSecurity
public class SecurityConfig {
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        return http
                .csrf(AbstractHttpConfigurer::disable)
                .sessionManagement(s -> s.sessionCreationPolicy(STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/actuator/health/**").permitAll()  // + "/actuator/info" when built for a UI
                        .anyRequest().authenticated())
                .oauth2ResourceServer(oauth2 -> oauth2.jwt(Customizer.withDefaults()))
                .build();
    }
}
```

## Knowledge Base

Spring Boot 4.x, Java 21 to 25, Spring WebFlux, Project Reactor, Spring Data JPA, Spring Security, OAuth2/JWT, Hibernate, R2DBC, Spring Cloud, Micrometer, JUnit 5, Testcontainers, Mockito, Maven, Liquibase, Paketo Buildpacks, Skaffold

## Source

Adapted from Piotr Mińkowski's `spring-boot` skill, https://github.com/piomin/claude-ai-spring-boot/tree/259af588762e843d2a026a8047485010ee321ab9/skills/spring-boot, under the Apache License 2.0, whose text is in `LICENSE.txt` beside this file. This file and its references are modified. Changes from upstream:

- The description rewritten in the registry's form, for Java 21 to 25 and Liquibase, with the boundaries against `java-spring-standards`, `spring-architecture`, `spring-data-jpa`, `postgresql-expert` and `springboot-security`. The introduction names Java 25 and `java-modern`.
- The "When to Use" list dropped, because the registry routes on the description alone; its items are in the description.
- The section "House Rules Win" added: `java-spring-standards` first, Liquibase as the only migration tool, client scaffolds kept as they are.
- Flyway replaced by Liquibase everywhere, because the registry forbids Flyway (`postgresql-expert`): the workflow step, the starters table row, the reference guide row, the MUST DO and MUST NOT DO items, and in the references the migration section of `data.md`, rewritten for Liquibase, and the migration test of `testing.md`.
- The reference files `ai.md` (Spring AI) and `ui-contract.md` (springdoc contract export, Keycloak, "Connect a UI") not copied, as out of scope for the registry. Their rows dropped from the reference guide; the UI contract MUST DO item now points to the contract rules kept in `references/web.md`.
- Pointers to upstream skills the registry does not carry (`conventions`, `event-driven`, `code-quality`, `jpa-patterns`) replaced by `spring-architecture` and `spring-data-jpa` or removed; the CQRS and Event Sourcing branches of the workflow and of "Architecture Patterns" replaced by one sentence saying they are not covered.
- The example base package `pl.piomin.services` replaced by `com.example.app` here and in the references.
- A Jackson 3 note added to the Boot 4 notes, from upstream's `testing.md`. Liquibase added to the knowledge base line; the reference guide links the files and lists a few more of their topics.
- In the references: a `## Contents` section in each; the em dashes rewritten; the RestClient SSL example in `security.md` rewritten with `RestClientSsl`, because `ClientHttpRequestFactories` was removed in Boot 4; the Docker and Paketo examples in `cloud.md` moved from Java 21 to 25; in `cloud.md` notes added for projects deployed from a client scaffold's Helm chart; in `testing.md` the check mark emoji removed from a code comment; in `architecture.md` the rows for Flyway and the UI contract now name Liquibase and `web.md`.
- This section added. Nothing else changed.
