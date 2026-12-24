---
name: java-modern
description: "This skill should be used when writing or modernizing Java 21 to 25 code in a Spring Boot 4 project and choosing between language features: records for DTOs, commands, events and projections (never JPA entities), sealed interfaces with exhaustive pattern-matching switch, virtual threads (spring.threads.virtual.enabled) and what still pins them, scoped values instead of ThreadLocal, unnamed variables, flexible constructor bodies, stream gatherers, text blocks for SQL and JPQL, sequenced collections. Trigger phrases: \"record or class for this DTO\", \"turn on virtual threads\", \"modernize this Java code\", \"sealed interface for these results\", \"upgrade to Java 25\". For general core Java conventions (Optional, Streams, Lombok, logging, POI, iText) use java-expert; for Spring configuration use spring-boot or spring-expert."
---

# Java Modern Skill

Java 25, the current LTS, is the target for new code; Java 21 is the floor. Spring Boot
4 runs on Java 17 or later, so check the project's `maven.compiler.release` (or Gradle
toolchain) before using a feature newer than the floor. The language features are known;
this skill holds only the choices that matter in a Spring Boot codebase.

## Records
- **Use for:** request/response DTOs, commands, queries, events, projections, value objects. Immutable, `equals`/`hashCode` by components, no Lombok.
- **Never for JPA entities** (needs a no-arg constructor, mutable state, proxies). A record may be a `@Embeddable` only when the JPA provider supports it; check before using.
- Validate in the compact constructor or with Bean Validation on components (`@NotBlank String name`).
- Defensive copy of collections in the compact constructor: `items = List.copyOf(items)`.

```java
public record CreateOrderRequest(@NotNull Long customerId, @NotEmpty List<OrderLine> lines) {
    public CreateOrderRequest {
        lines = List.copyOf(lines);
    }
}
```

## Sealed Types and Pattern Matching
- Model a closed set of results, events or states as a `sealed interface` with record implementations; the compiler then checks that every `switch` is exhaustive.
- Prefer `switch` with patterns over `instanceof` chains. No `default` branch on a sealed type: a new variant must break the compile, not fall through silently.

```java
public sealed interface PaymentResult permits Paid, Declined, Pending {}
public record Paid(String transactionId) implements PaymentResult {}
public record Declined(String reason) implements PaymentResult {}
public record Pending(Instant retryAfter) implements PaymentResult {}

String message = switch (result) {
    case Paid p -> "Paid " + p.transactionId();
    case Declined d -> "Declined: " + d.reason();
    case Pending p -> "Retry after " + p.retryAfter();
};
```

- Guards: `case Declined d when d.reason().isBlank() -> ...`. Record deconstruction patterns: `case Paid(var id) -> ...`.
- Unnamed variables (Java 22 and later): `case Pending _ -> ...`, `catch (NumberFormatException _)`, when the binding is not used.

## Virtual Threads
- One property turns on virtual threads for request handling and `@Async` / task executors: `spring.threads.virtual.enabled: true`. Blocking JDBC and `RestClient` calls then scale without reactive code.
- **Pinning.** On Java 21 to 23 a virtual thread blocked inside `synchronized` pins its carrier thread: there, use `ReentrantLock` where a lock is held across blocking I/O. From Java 24 (JEP 491) `synchronized` no longer pins, so on Java 25 the rule is needed only for code that must also run on 21. A virtual thread still pins while it runs native code and while it blocks in a class initializer.
- Do not pool virtual threads, and do not size a connection pool by thread count: the database connection pool is now the bottleneck, so keep its size deliberate.
- No `ThreadLocal` for large per-request state. On Java 25 use a `ScopedValue` (final since JEP 506) bound for the duration of the call; otherwise pass the state explicitly.
- Do not mix with WebFlux: virtual threads are the answer for blocking MVC code.

## Constructors (Java 25)
- Flexible constructor bodies (JEP 513): statements may run before `super(...)` or `this(...)`, as long as they do not use the instance being built. Validate or normalize arguments there instead of in a static helper.

```java
public class PositiveAmount extends Amount {
    public PositiveAmount(BigDecimal value) {
        if (value.signum() <= 0) {
            throw new IllegalArgumentException("amount must be positive");
        }
        super(value);
    }
}
```

## Text Blocks
- Use for multi-line SQL, JPQL and JSON in tests; indentation is stripped relative to the closing `"""`.

```java
@Query("""
    SELECT o FROM Order o
    WHERE o.customerId = :customerId AND o.status = :status
    """)
List<Order> findByCustomerAndStatus(Long customerId, OrderStatus status);
```

## Collections and Streams
- `list.getFirst()` / `getLast()` / `reversed()` (Sequenced Collections) instead of `get(0)` / `get(size() - 1)`.
- `Stream.toList()` for an unmodifiable result; `Collectors.toList()` only when the caller mutates it.
- Stream gatherers (final since Java 24) for windowing and stateful steps a collector cannot express: `stream.gather(Gatherers.windowFixed(100))` to process in batches of 100.

## Preview Features
- Structured concurrency and primitive types in patterns are still preview features in Java 25. Do not use them in production code unless the project compiles with `--enable-preview` on purpose.

## Quick Decision Guide

| Need | Use |
|------|-----|
| DTO, command, event, projection | `record` |
| JPA entity | class (no-arg constructor, mutable), never a record |
| Closed set of variants | `sealed interface` + records + exhaustive `switch` |
| Blocking I/O at scale | virtual threads via the property; `ReentrantLock` around I/O only where the code must also run on Java 21 |
| Per-request context on virtual threads | `ScopedValue` (Java 25), or explicit parameters |
| Argument checks before `super(...)` | flexible constructor body (Java 25) |
| Batching a stream | `Gatherers.windowFixed(n)` |
| Multi-line SQL/JPQL/JSON | text block |

## Source

Adapted from Piotr Mińkowski's `java-modern` skill, https://github.com/piomin/claude-ai-spring-boot/tree/259af588762e843d2a026a8047485010ee321ab9/skills/java-modern, under the Apache License 2.0, whose text is in `LICENSE.txt` beside this file. This file is modified. Changes from upstream:

- The description rewritten in the registry's form, for Java 21 to 25, with the boundary against `java-expert`, `spring-boot` and `spring-expert`.
- The "When to Use" list dropped, because the registry routes on the description alone; its items are in the description.
- Updated from a Java 21 baseline to a Java 25 target: the introduction rewritten; the pinning rule split between Java 21 to 23 and Java 24 or later (JEP 491); `ScopedValue` (JEP 506) named for per-request state; unnamed variables, flexible constructor bodies (JEP 513) and stream gatherers added; the "Preview Features" section added; the "Collections" section renamed "Collections and Streams"; the decision guide extended with the new rows.
- This section added. Nothing else changed.
