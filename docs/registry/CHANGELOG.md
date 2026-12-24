# Changelog

All notable changes to catalog capabilities are documented here.

Format: `[name@version] - YYYY-MM-DD` for releases, `[Unreleased]` for pending changes.

## [Unreleased]

### Added (2026-12-24)

**Twelve skills for building a GKE-hosted Spring Boot and micro frontend application, in
`dev-standards@1.3.0`.** Ten are third-party, copied as text under the "Third-party
content" rule and each closed by a `## Source` section listing every change; two are our
own.

- From `google/skills` at `89b3b35` (Apache-2.0): `gke-workload-security`,
  `gke-workload-identity`, `gke-productionize`, `gke-manifest-generation` and
  `cloud-sql-basics`. Dropped: the audit script of `gke-workload-security` (replaced by a
  `gcloud container clusters describe` query and a table of expected values), the
  `mcp-usage` reference of `cloud-sql-basics` and every pointer to an MCP server, the
  usage-tag "Attribution" sections, and pointers to upstream skills the registry does not
  carry (`gke-productionize` section 2 now holds the per-area checks itself).
- From `wshobson/agents` at `4d7f668` (MIT): `helm-chart-scaffolding` (without
  `scripts/validate-chart.sh`) and `openapi-spec-generation` (an OpenAPI 3.1 `nullable`
  example corrected to a type array, a section on which version to target).
- From `affaan-m/everything-claude-code` at `88e768f` (MIT): `springboot-security`.
- From `piomin/claude-ai-spring-boot` at `259af58` (Apache-2.0): `spring-boot` (without
  the AI and UI-contract references) and `java-modern`, as two skills. Flyway is replaced
  by Liquibase throughout, because `java-spring-standards` and `postgresql-expert` forbid
  Flyway; the client TLS example uses `RestClientSsl`, since Boot 4 removed
  `ClientHttpRequestFactories`; `java-modern` targets Java 25 and marks what is still
  preview there.
- Our own: `module-federation`, written from the Module Federation 2.0 and webpack
  documentation (runtime remotes from per-environment configuration, a shared component
  library exposed as a remote, React and the design system as singletons, remote URLs
  versioned by major, the async bootstrap boundary, failure handling), and
  `apigee-proxy` (only APIs called by front ends, other applications or partners get a
  proxy; policy chain, API products and one app per consumer, delivery as code).

UniCredit UCX rule: on those projects the platform's scaffold Helm chart and the
APIGW_PROXY, TGS and SFW proxy scaffolds are used as generated, with only their expected
values filled in and defects reported rather than patched. It is a section of
`helm-chart-scaffolding` and `apigee-proxy`, with pointers from `gke-manifest-generation`
and `gke-productionize`; no scaffold content is copied. `how-to-write-a-capability.md`
now states when a client-platform rule may live in a copied skill, and that house rules
win over upstream content.

Changed: `java-spring-standards` moves its baseline to Java 25 and Spring Boot 4
(Framework 7, Jakarta EE 11, Jackson 3, Security 7, `eclipse-temurin:25-jre-alpine`) with
the Boot 4 starter names, notes the Boot 3.5 equivalents and points to `spring-boot`,
`java-modern` and `springboot-security`; `spring-expert` and `java-expert` state the same
versions and point to the new skills; `developer-java` defaults to Spring Boot 4 on Java
25 and lists the new skills. `triggers.json` was written for all twelve, five positives
and five near misses each, and `evals.json` with three scenarios for `module-federation`
and `apigee-proxy`.

### Added (2026-11-13)

**`status-update-sintetico`, in `docs-branding@1.4.0`.** The house format for a synthetic
executive status update: one self-contained HTML page with, per stream (a country, an
environment, a test gate), one row per activity with done over total and its percentage, an
ETA, and a light against the stream's target date, a `Totale overall` row, and only the
blockers that stop an activity listed under the chart. The lights carry Luca La Rosa's
meaning: green makes the date, yellow the date is at risk, red the date will not be met, grey
no numbers in the source. They are computed by the page from the data block with fixed rules
(target passed, a blocker resolved after the target or an ETA past a two working day margin
give red; an open blocker, a scope part not reported or an ETA that cannot be computed give
yellow), so an activity at 100% with an open blocker is never green and a single data point
is never extrapolated. The ETA comes from a declared date or from the pace between two
snapshots in working days, holidays excluded. The stream light is the worst of its rows and
the page writes the reason beside every non-green light. Light and dark mode, readable at
375 px, status colours paired with a shape and a label, `window.__check` for data errors.
Written for the J2C status updates of Austria production and the Germany pre-UAT after no
community skill met the brief: four were read through the GitHub API at fixed commits and
contributed one idea each, listed in its `## Method sources` section; no text was copied.
`triggers.json` and `evals.json` were written first: 5 positives and 6 near misses (a 3P chat
message, the detail register, a slide deck, a generic bar chart, an Excel Gantt, a visual
explainer) and 3 scenarios on blockers, single data points and pace.

### Added (2026-11-09)

**`c4-architecture`, in `analysis-architecture@1.1.0`.** Leonardo Flores's skill for
documenting architecture with the C4 model as Mermaid diagrams as code, read from
`softaworks/agent-toolkit` at `3027f20` (MIT) and copied as text, as `apple-design` was. No
official C4 skill exists: this is the community one with the widest reach, and its rules
match the c4model.com guidance (containers are deployable and components are not, shared
libraries are not containers, a broker is drawn as its topics, external systems are black
boxes, under 20 elements per diagram). It covers the five diagram types with the audience
each one serves, the full Mermaid C4 syntax, microservice and event-driven patterns, and a
catalogue of modelling mistakes. Markdown only, with no script, hook or network call.
Changes from upstream, listed in its `## Source` section: the description rewritten to draw
the boundary against `uml-diagram-generator`, `visual-explainer`, `software-architect` and
BPMN; "Output Location" limited to code repositories; two subsections added, "Notation"
(key, title with type and scope, acronyms, one look per element across levels, from the
c4model.com notation guide and checklist) and "Rendering for a Deliverable" (Mermaid's
automatic layout overlaps labels past about ten elements); a `## Contents` in the three
references; the upstream README not copied. The directory carries the upstream licence text
as `LICENSE.txt`. `triggers.json` was written first: 5 positives and 6 near misses, against
UML diagrams, a visual explainer, an ADR, a branded slide, a codebase structure map and
BPMN. The README roster of `analysis-architecture` now also lists `app-inventory`, missing
since it was added.

**`c4-html-deliverable`, in `docs-branding@1.3.0`.** The house format for a C4 architecture
deliverable: one self-contained HTML page with System Context, Container and Component
diagrams, generated as inline SVG from one Python model, so an element keeps its name, colour
and shape on every level. The Container chapter carries a tab menu, and every tab draws the
same compact copy of the Container layout: the first with every element and call in its normal
style, the detailed diagram collapsed below it; then one tab per main use case, a C4 dynamic
diagram that lights up the elements and calls it uses, numbers them in order and lists the
steps beside it. A Component chapter takes the same menu for the internal paths of its
container, and network entry points such as virtual IPs are an `infrastructure` kind drawn
as a pill outside the system boundary. Inactive panels stay laid out, collapsed and invisible,
never `display:none`, because Safari draws an SVG first laid out hidden wrongly once shown.
Tabs follow the ARIA pattern, take deep links (`#uc2`), scroll sideways on a phone, and
print one panel per page; without JavaScript every panel shows in sequence. `DOC["pages"]` adds
pages after the model, such as the network and infrastructure of one environment, behind a page
menu under the header with the same tab rules; a deep link opens the page and the tab around its
target. About, Open decisions and C4 conformance can be left out. Every view carries
its key, notes, element and relationship lists and its Mermaid C4 source. The skill ships the
engine (`scripts/render.py` with a geometric collision check over arrows, labels, badges,
zones and canvas; `scripts/check.py`; `scripts/build.py`, which exits 1 while any warning is
left), a worked example in `assets/template/` (a fictional order platform), the house standard
in `references/standard.md` and the file format with a warning-to-fix table in
`references/spec-format.md`. Two themes: `unicredit`, from the `unicredit-design-system`
tokens, and `accenture`, from `accenture-branding`. It was built for a client deliverable and
carries none of its content. `triggers.json` was written first: 5 positives and 6 near misses,
against C4 notation in Mermaid, a visual explainer, UML, a slide deck, a UniCredit Word document
and an ADR. Python standard library only, no network call.

### Changed (2026-11-09)

**`uml-diagram-generator`, in `docs-branding@1.3.0`.** Its description names C4 model
diagrams among the non-UML diagrams it does not draw and points to `c4-architecture`, so
that "component diagram" in a C4 request no longer pulls it. One near miss added to its
`triggers.json`.

**`visual-explainer`, in `docs-branding@1.3.0`, and `c4-architecture`, in
`analysis-architecture@1.1.0`.** Both descriptions name `c4-html-deliverable` among what they
do not do, so a request for a C4 page for readers no longer lands on the generic explainer or on
the notation skill. `c4-architecture` also points to it from "Rendering for a Deliverable", and
its `## Source` list records the change. One near miss added to each `triggers.json`.

### Added (2026-11-04)

**`apple-design`, in `dev-standards@1.2.0`.** Emil Kowalski's skill on Apple's interface and
motion principles translated for the web, read from `emilkowalski/skills` at `f1090be`
(MIT) and copied as text, like the four skills of 31 October. It covers response and 1:1
tracking, interruptibility, springs in Apple's damping and response terms with the values
Apple ships, velocity handoff, momentum projection, rubber-banding, translucent materials
and depth (`backdrop-filter` layers, material weight, vibrancy, scroll edge effects,
materializing rather than fading), multimodal feedback, the reduced-motion,
reduced-transparency and contrast signals, size-specific tracking and leading, and the
eight design principles of WWDC 2026. It is Markdown only, with no script, hook or network
call. Changes from upstream, listed in its `## Source` section: the description rewritten
to draw the boundary against `animate`, `review-animations`, `frontend-design` and
`design-expert`, the "Initial Response" fixed greeting dropped, and 65 em dashes rewritten.
The directory carries the upstream licence text as `LICENSE.txt`. `triggers.json` was
written first: 5 positives and 7 near misses, against `animate`, `review-animations`,
`remove-animations`, `frontend-design`, `design-expert`, `css-expert` and a native SwiftUI
request. `developer-frontend` is unchanged: its body already sits at the 10000 character
ceiling, so the skill is reached through its own description.

### Added (2026-10-31)

**`frontend-design`, `animate`, `review-animations` and `remove-animations`, in
`dev-standards@1.1.0`.** The registry's first third-party content, copied as text after a
review rather than installed. `frontend-design` is Anthropic's skill, read from
`anthropics/skills` at `ca45fc4` (Apache-2.0): it sets a visual direction for an own-brand
interface, plans a compact token system (4 to 6 named colours, type roles, ASCII
wireframes), reviews the plan against the brief for generic defaults, then builds with one
orchestrated motion moment and a quality floor. The three motion skills are Emil
Kowalski's, read from `emilkowalski/skills` at `a81dbca` (MIT): `animate` builds motion in
decision order (frequency gate, purpose, cheapest tool, properties, curve and duration,
interruption, reduced motion), `review-animations` returns a Before / After / Why table and
a Block or Approve verdict, `remove-animations` deletes or reduces the motion that fails its
gate and reports what it kept. Left out: `animation-performance`, because most of its rules
already sit in `animate` and in the review standards and its own additions lean on React
and Framer Motion; `improve-animations`, whose audit writes plans into the project and fans
out subagents; `animation-vocabulary`, a naming glossary for people rather than builders;
and every React Native, Swift and library-specific skill. All files are Markdown, with no
script, hook or network call. Changes from upstream, listed in each skill's `## Source`
section: the em dashes rewritten (9 in `frontend-design`, 121 across the motion skills and
their references), frontmatter reduced to `name` and `description` (`license` and
`disable-model-invocation` dropped, so `review-animations` can now be loaded by agents),
the "Initial Response" fixed greeting dropped, pointers to upstream skills the registry
does not carry replaced, `RECIPES.md` and `STANDARDS.md` moved under `references/` with a
contents list, and a scope line under the `frontend-design` title. Each skill directory
carries the upstream licence text as `LICENSE.txt`. The descriptions say the skills are for
own-brand products with no company design system and send client systems to
`design-expert`, which is unchanged. `triggers.json` was written first for each: 14
positives and 28 near misses in all, against `design-expert`, `css-expert`,
`vanilla-expert`, `unicredit-design-system`, a code-only request and each other.
`developer-frontend` gains one entry in Step 3 that sends own-brand work to
`frontend-design` and motion to the three motion skills; its description is unchanged. The
convention for copied skills is in `docs/registry/how-to-write-a-capability.md`,
"Third-party content".

### Added (2026-10-22)

**`visual-explainer`, in `docs-branding@1.2.0`.** A one-page interactive HTML explainer for
a system, workflow or process, written for a non-specialist reader: dashed zones, clickable
components with a detail panel, flow buttons that animate their numbered steps on the
diagram, an optional yes/no table that answers the user's literal question, light and dark
mode. `assets/template.html` carries the CSS and rendering code unchanged from the first
page built with it, and placeholder data in one block between `DATI` and `FINE DATI`; the
skill fixes the content limits (3 to 5 flows, at most 7 steps, node text that fits its box)
and the checks before delivery: screenshots at 1440 and 375 px in both colour schemes, no
page overflow at 375 px, every flow clicked. That first page overflowed at 375 px because
the single-column grid grew to the 940 px minimum width of the diagram; the template sets
`grid-template-columns:minmax(0,1fr)` so only the diagram scrolls. The interface strings
are Italian and the skill lists them for translation. `triggers.json` carries four
positives and four near misses against `uml-diagram-generator`, `presentation-creator`,
data charts and READMEs.

**`unicredit-document-template`, in `docs-branding@1.1.0`.** The UniCredit Word document
template, measured from the OOXML of a reference UniCredit runbook rather than designed:
US Letter with 2.5 / 2 cm margins, Arial only, a five-colour palette (`000000`, `777777`,
accent `B00417`, header fill `D9D9D9`, grid `999999`), the cover with logo and metadata
table, document control, PART labels with a red rule, manually numbered sections, one table
design in two sizes, and seven mandatory tables. The reference has no table of contents;
the template requires one, and the values that had to be added for it are listed in
`_added` of `assets/doc-tokens.json`, the single source both scripts read.

`scripts/build_uc_docx.py` renders a JSON spec, so numbering, Part labels, the TOC and every
visual value are computed rather than remembered. `scripts/check_uc_docx.py` prints the
outline and tables a reader would see and fails on any template break; run on the reference
itself it reports the expected eight: the `UniCredit` typeface declared in two heading
styles, em dashes, no TOC, the Part label form, and three front subheadings in the outline. The UniCredit logo is not bundled, because the repository is
public: the builder takes it from an existing UniCredit document with `--logo-from`.

Two renderer findings are encoded in the builder: macOS Quick Look resolves
`abstractNumId` by position, so bullet ids are the next free ones rather than a fixed high
value, and it ignores table-level `tblCellMar`, so cell margins are written per cell as the
reference does. `triggers.json` carries four positives and four near misses, including the
Bricks and Accenture queries shared verbatim with `accenture-branding`.

### Fixed (registry-wide sweep, 2026-08-31)

Five findings from a skill-by-skill review, each with the gate that would have caught it.

**A dead instruction in an eval.** `plugins/deliberation/evals/deliberative-decision-engine/scenarios.md`
told a human to run `cp claude-catalog/agents/deliberation/*.md .claude/agents/`. That
directory has not existed since the plugin migration. It now names
`/plugin install deliberation@claude-registry` or `./scripts/install-local.sh deliberation`,
and the second was run against a throwaway `CLAUDE_CONFIG_DIR` to prove it installs the
seven agents. `bmad/workflows.json` carried the same dead path in its `_comment`.

New gate `RETIRED_PATHS`, scanning `plugins/` and `bmad/` only. Eight files name
`claude-catalog/` or `claude-marketplace/`; six are records of the migration in
`wiki/Changelog.md` and two `docs/` pages, which must be able to name what was removed.
Failing on all eight is how a gate becomes decoration, so this one covers the two
surfaces where something follows the path. It matches only the path form, which is why
`CLAUDE.md` can still state that neither directory exists.

**Five files with an unbalanced code fence.** The three `python-to-*-migration-expert`
SKILL.md files and two of their `worked-example.md` each carried a stray closing ```
left over from an earlier edit. A lone fence opens a block rather than erroring, so
everything after it renders as code: in `python-to-java-migration-expert` that was the
quality checklist and both reference links. Nothing caught it, because the links still
resolved as text and the bodies stayed under the line ceiling. New gate
`validate_code_fences()`.

This also invalidated the earlier em dash census, which used a fence state machine that
those five files corrupted.

**`${CLAUDE_PLUGIN_ROOT}` with no path after it.** `validate_plugin_root_refs()` required
a slash, so a bare mention was invisible to it and surfaced only in
`scripts/test-clean-install.sh`, which is much slower. The first material to hit this was
`gemini-interop`, which documents the variable rather than using it. Gate tightened; the
convention is to name the variable without the braces when writing about it.

**Em dash in output templates, second pass.** The earlier sweep covered `markdown`-tagged
fences and missed untagged ones. 367 occurrences across 43 blocks, including the phase
legend `analysis-architecture/orchestrator` prints to the user. Now zero in prose and
zero in templates, measured with the same fence model the gate uses. The 245 that remain
are deliberately kept and every one of them sits inside a language-tagged fence (java 75,
typescript 67, sql 32, python 30, and eight smaller languages), where the character is part
of a comment being illustrated rather than something the registry says.

An earlier draft of this paragraph ended with the claim that column-aligned blocks kept
their widths, "verified by comparing column positions across 241 blocks before and after".
That was false, and the verification behind it was too weak to notice: it compared column
positions only within blocks where every line shared a single column, which is exactly the
shape the damaged blocks did not have. Review caught what the check could not.
`schematics.md:76` and `:167` were left 59 characters wide inside a diagram whose other
rules are 60. `bootstrap-protocol.md:78` and `:79` lost a column against the five rows they
align with. `tanstack/SKILL.md:30` took a comma where its nine siblings take a colon and
padding. All are repaired, and the check is now diff-aware over the whole changed set: the
27 box rules in `schematics.md` measure 60, the seven `bootstrap-protocol.md` rows place
their pipes at columns 6, 38 and 87, and no closed box changed width.

The sweep also reached for a separator it was not entitled to. 11 em dashes became pipes
rather than a comma, a colon, parentheses or a sentence break, all of them in `=== ... ===`
status banners, and one of those sat directly above a pipe table in `bootstrap-protocol.md`,
where a reader would take it for a column. They are commas now, at the same width.

492 em dashes were removed in total, and the 311 sites a line-for-line diff can classify are
not 311 commas: 211 commas, 69 colons, 8 parenthetical and 23 rewritten into a new sentence.
The distinction is the whole difficulty, because a dash carrying "namely" turns into a list
the moment a comma replaces it. The worst instance was a dispatch prompt in
`deliberation/references/deliberation/dispatch-templates.md:154`, which told an agent to
read every file under a directory and then, after a dash, named what those files are. A
comma there converts one instruction into a list of four separate things to go and read.
It takes parentheses now.

**`category` in six `plugin.json` files.** `claude plugin validate` warned on every one:
the field belongs in the marketplace entry and Claude Code ignores it at load time. The
marketplace entries already carried the same value, asserted before removal. The whole
marketplace now validates with no warnings.

### Fixed (second review pass, 2026-08-31)

Everything above was reviewed again against the tree rather than against its own
description. Six defects in the fixes themselves, and one in the repository they were
supposed to protect.

**The fence gate counted fences instead of matching them.** `validate_code_fences()`
asserted that each file held an even number of fence lines. A file carrying one stray
closer and one unclosed opener holds an even number, so the gate passed precisely the
combination it exists to catch. It is now built on `scan_fences()`, a CommonMark state
machine shared with `validate_plugin_root_refs()` so the two cannot disagree about which
lines are code: a closer must be bare and at least as long as its opener, a fence carrying
an info string can never close anything, and blocks do not nest. Reading the corpus that
way surfaced a sixth stray fence, at
`plugins/analysis-architecture/agents/functional-analyst.md:172`, swallowing 54 lines
including both reference links. Four files whose templates quote a three-backtick fence
were promoted to four-backtick outer fences, applied uniformly per construct rather than
only where the damage happened to show.

**The retired-path pattern excluded the characters that precede a path.** The lookbehind
was `(?<![\w/.-])`, which refuses a match after `/`, `.` or `-`. Those are the characters
a path is actually written after, so `./claude-catalog/x`, `../claude-catalog/x`,
`~/dev/claude-registry/claude-catalog/x` and `$ROOT/claude-catalog/x` all passed: four of
the six forms that occur in this corpus. It is `(?<![\w-])` now, which still distinguishes
`my-claude-catalog/` from the real name, and it catches six of six.

**The gate missed the one live broken instruction in the repository, twice over.**
`scripts/present.sh:125` told the model to follow a brand standard at
`claude-catalog/policies/accenture-branding.md`, a file removed in the plugin migration.
The scan did not see it because `scripts/` was out of scope and because the glob covered
`.md` and `.json` only. Both are fixed: the scan now follows `scripts/` and `hooks/` as
well, over every file rather than two extensions. The line points at the
`accenture-branding` skill, which the agent preloads.

**`present.sh` could not run on macOS at all.** Two lines below that dead instruction,
`realpath -m` is a GNU extension. BSD `realpath` rejects the flag, and under `set -e` that
ended the script before it ever built a prompt, so the dead reference was academic: nobody
on a Mac got far enough to follow it. Replaced with `mkdir -p` and
`cd "$dir" && pwd -P`, which is portable and creates the output directory that the old line
assumed already existed.

**Two gates disagreed about the same string.** `validate_plugin_root_refs()` was tightened
to reject a bare `CLAUDE_PLUGIN_ROOT` reference with no path after it, but
`scripts/test-clean-install.sh` was not, so material could satisfy one gate and fail the
other. The tightened gate was also wrong on its own terms. It rejected the variable used as
a `cwd` value in a documented MCP snippet, which is correct usage, and the rationale given
for it in the entry above is half false: `install-local.sh:112` rewrites the variable only
inside the loop over `agents/`, while skills and references are copied with `cp -R` and
never rewritten. Both gates now apply one rule, and the note above about naming the
variable without its braces is superseded: a bare reference is an error in agent prose
outside a code fence, and legal everywhere else.

**`gemini-interop` carried three wrong facts under a heading that said "verified".** The
sub-agent frontmatter key is `subagent`, not `agentName`. The settings hierarchy has seven
layers rather than four, and the omitted one matters most: the System settings file at
layer 5 overrides every other settings file, which is how a managed workstation wins an
argument with a user. The policy tier table placed Workspace at tier 2 beside Extension; it
is tier 3, and it is currently non-functional (`google-gemini/gemini-cli` issue #18186).
Three further corrections went the other way, against claims of mine that were too strong:
`gemini extensions validate` is documented at `docs/cli/cli-reference.md:103` and is not a
binary-only discovery, `CLAUDE_PROJECT_DIR` is documented at `docs/hooks/index.md:144`, and
the system settings path given was Linux-only (macOS is
`/Library/Application Support/GeminiCli/settings.json`).

**Five of the plan's eight wave exits could not fail.**
`docs/gemini-twin/twin-registry-plan.md` gives each of its eight waves a single exit
criterion, stated as a command that exits non-zero while the wave is incomplete. Five were
defective in one of two ways: vacuously true, where the command succeeds whether or not the
wave happened, or impossible, where it asserts on a file the wave does not produce. All
eight were rewritten, and the two failure modes are now designed against rather than
avoided case by case: `--expect-total N` exists so that no criterion can be satisfied by an
empty ledger, and the corpus wave counts its files before running `--check`, because an
empty corpus regenerates nothing and diffs clean.

One finding inverted a risk in that plan, and it is the reason the plan's local-path
fallback is no longer treated as always available. `security.allowedExtensions` is tested
with `new RegExp(pattern).test(getRealPath(installMetadata.source))` on every install, in an
`if / else if` whose `blockGitExtensions` branch never runs while `allowedExtensions` is
non-empty. The test is not gated on source type, so a local path is subject to it as much as
a git URL, and the same test runs again in `_buildExtension`, the load path, where it warns
and returns null. A managed workstation can therefore block the local-path install the plan
depends on, and can silently unload extensions that are already installed. Verified by
reading the installed `0.57.0` bundle, not the documentation.

### Added (gemini-interop@1.0.0, 2026-08-30)

A seventh plugin, holding the Gemini CLI knowledge needed to plan and later build a twin
registry that runs on Google's Gemini CLI instead of Claude Code. Every claim about
Gemini CLI in these files is verified against the released `v0.57.0` tag of
`google-gemini/gemini-cli`, not against `main`: the five load-bearing documents (skills,
sub-agents, extensions, hooks, custom commands) are byte-identical between the two, so
the material holds on the current stable release.

Four skills and one agent:

- `gemini-cli-expert`, driving the CLI itself: the settings hierarchy, `GEMINI.md` and
  its import syntax, the built-in tool names, the three ways to restrict a tool, skill
  discovery tiers, and the diagnosis order for a capability that will not load.
- `gemini-extension-authoring`, producing the distribution unit: the
  `gemini-extension.json` manifest, the convention directories that are discovered rather
  than declared, `${extensionPath}`, declared settings and secrets, and the two release
  paths.
- `cross-host-parity`, the mapping in both directions, plus the four structures that have
  no counterpart.
- `capability-parity-sync`, the procedure and ledger that keep the two registries in step,
  with a drift check specified as three failing conditions rather than a description.
- `gemini-porter`, which performs the translation and refuses the cases that need
  restructuring first.

The name `claude-gemini-parity` was rejected by `validate_skills()`, which forbids
"claude" and "anthropic" in a skill name. It is `cross-host-parity`.

`plugins/gemini-interop/.claude-plugin/plugin.json` deliberately omits `category`.
`claude plugin validate` warns that the field belongs in the marketplace entry and is
ignored at load time, and the marketplace entry already carries it. The six older plugins
still declare it and still draw that warning.


### Known issue (three commits on main do not build, 2026-08-30)

`dcf474f`, `a2cdfc3` and `961e76d` each fail `validate_registry.py` with 94 errors. Their
tip, `d2ec296` onward, is clean, and CI runs against a pull request head rather than the
commits inside it, so the normal review flow is unaffected. What is affected is `git bisect`
and any direct checkout of those three SHAs.

Cause: those commits were staged with `git add plugins/ ':(exclude)plugins/*/references/*'`
in order to leave a concurrently running job's files alone. That pattern also matches
`plugins/<plugin>/skills/<skill>/references/*`, so 21 newly created skill reference files
were held back while the `SKILL.md` files linking them were committed. The links resolved
again one commit later, when the excluded files landed.

The history is deliberately left as it is rather than rewritten, because `main` is shared
and a force push would leave anyone who had already pulled with a diverging history to
resolve by hand. Anyone bisecting through this range should skip those three commits.

### Added (CI gates that landed without an entry, 2026-08-29 to 2026-08-30)

Five validator gates, one CI step and one corpus rewrite reached `main` without a changelog
entry. Recorded here, with the strength of each stated as the code states it.

**`validate_evals()` locks both eval schemas and rejects a self-grading description.**
Errors on a `triggers.json` that is not a flat list, on either file having a key set other
than the documented one, on an `evals.json` fixture path that does not resolve against the
eval directory, and on a `triggers.json` `description` that either matches a verdict
phrasing (`primary invocation`, `should activate`, `should not activate`, `route to` in its
`route`, `routes` and `routed` spellings, `belongs to`, `use <word> instead`) or names an
agent or skill that the case's own `query` does not mention.

**The trigger suites no longer grade themselves.** 364 of 365 descriptions named the
routing winner, so a nine-line keyword table with no semantics scored 99.7 percent. Every
description now states what the query is about and never the verdict, and the same query
used as a positive in one file and a negative in another carries the same description. The
keyword table now scores 53.0 percent against a 52.8 percent base rate. 27 same-language
negatives were added so the negatives stop being cross-language flips any matcher catches.

**`validate_workflow_dag()` compares `bmad/design/workflow-dag-draft.json` against the
tree by name.** Errors on a listed agent that is not on disk and on an agent on disk that
is not listed. It had drifted with two removed capabilities listed and two existing
supervisors missing, and because those cancelled out a count check would have passed.

**`validate_cross_plugin_references()` requires a `references/...` path to resolve or to
name its owner.** Errors when the path resolves neither beside the file nor at the plugin
root and the line does not say which plugin owns it, and errors again when the line does
name an owner but the file is not in that plugin.

**`scripts/test-clean-install.sh` runs in the `Validate catalog` job.** It installs every
plugin into a throwaway `CLAUDE_CONFIG_DIR` and asserts the result is usable: frontmatter
parses, `${CLAUDE_PLUGIN_ROOT}` is gone, every reference path resolves, the counts match
the tree, and uninstall is clean. It runs under `continue-on-error` alongside
`hooks/tests/test-pre-tool-safety.sh`, and both are re-checked by the job's final step, so
a failure still fails the job after the findings comment has been posted.

**Five substance rules are gated as warnings.** `validate_substance()` reports a `SKILL.md`
body over 400 lines with no `references/` directory, a `when to use` heading inside a
`SKILL.md` body, a reference file over 100 lines with no `## Contents`, an agent body over
10 000 characters, and `model: opus` with no HTML comment in the body. All five call
`warn()`, so none of them fails the build. Measured at the commit that added them, three of
the five fire: 98 reference files with no `## Contents`, 23 opus agents with no recorded
reason, and 5 agent bodies over the ceiling. The other two are clean. They are warnings
because that backlog is real, not because the rules are optional.

### Fixed (retired names, eval schema, MCP pinning, 2026-08-30)

**The retired-capability gate scans the pages a teammate reads first.**
`validate_agent_references()` globbed `plugins/**/*.md` only, so the wiki catalog still
listed `developer-java-spring` and `code-reviewer` as available capabilities, and
`docs/quick-start.md` and `docs/pitch-claude-registry.md` repeated the second one. 19
`developer-java-spring` references renamed to `developer-java` and 6 bare `code-reviewer`
references repointed, across 7 wiki pages and 2 docs pages. The scan set is now
`plugins/**/*.md`, `wiki/*.md`, `docs/**/*.md`, `README.md` and `CLAUDE.md`. Exempt:
`docs/registry/CHANGELOG.md`, `docs/language-agnostic-design.md` and
`docs/modernization/`, because recording a removal necessarily names the thing removed.
`archive/` is not globbed at all. Consequence for contributors: removing or renaming a
capability means adding it to the `RETIRED` dict in
`.github/scripts/validate_registry.py` and updating every reference in the docs and the
wiki in the same pull request, or CI fails.

**`code-reviewer` resolves to where the capability actually lives.** References now read
`pr-review-toolkit:code-reviewer`, the plugin from the official Anthropic marketplace.
The bare name matches the `RETIRED` pattern and fails the build.

**One eval scenario schema.** `evals.json` carried two incompatible shapes: 16 scenarios
as `{id, prompt, expectations, timeout}` and 63 as `{agent, query, files,
expected_behavior}`. All 79 scenarios across 27 eval directories now use the second.
`agent` equals the eval directory name. `triggers.json` keeps its shape, a flat list of
`{query, should_trigger, description}`, and holds 411 entries across 73 files. Its
contents did change, in the same batch: see "The trigger suites no longer grade
themselves" below.

**`software-architect` negative trigger corrected.** "What are the security risks in this
codebase?" was listed as a prompt that must not activate `software-architect`, whose own
description names security among the non-functional requirements it assesses. It is now
a dependency-CVE query, which belongs to `technical-analyst`.

**MCP server specs must be pinned.** The root `.mcp.json` ran `@playwright/mcp@latest`
and `uvx --from git+https://github.com/antoinebou12/uml-mcp` with no ref, executing
whatever upstream published at launch, while the two plugin-level configs for the same
servers were already pinned. Root now matches: `@playwright/mcp@0.0.79` and
`uml-mcp@78137bd66bfeb9754d0d5de0be1016f4dc053cc6`. New `validate_mcp_pins()` gate reads
`.mcp.json` and every `plugins/*/.mcp.json`, and fails on an argument ending in `@latest`
or on a `git+` URL with no ref after the host. Consequence for contributors: adding an
MCP server means naming an exact version or commit SHA.

### Fixed (52 capability paths left pointing at the old catalog categories, 2026-08-29)

**Capability references addressed directories that no longer exist.** The plugin
migration flattened skills and agents out of their category directories, but 52 in-body
references across 15 files still addressed them as `backend/`, `frontend/`, `react/`,
`api/`, `testing/` and siblings. An agent told to invoke `api/rest-api-standards`, or a
reference block routing to `frontend/angular/angular-expert`, named something the runtime
cannot resolve. `api-designer` carried one as Quality self-check item 1. Some references
nested two levels deep, so the substitution needed a second pass to reach a fixpoint; the
sweep now reports zero. Capability names are flat: a skill is `<name>`, resolved inside
its own plugin.

**ASCII decision blocks realigned** after the category prefixes came off, including the
continuation lines under the entries, which had stayed indented to the width of the old
longer names.

**Prohibitions no longer swallow their own alternative.** Under `## What you never do`,
four bullets joined a prohibition to its recommended alternative with a colon, so "never
use Thread.sleep to wait for async operations: use CompletableFuture" reads as forbidding
`CompletableFuture` too. The alternative now goes in its own sentence. Convention for
authors: under a negative heading, never join a prohibition and its alternative with a
colon or a dash. Put the alternative in a separate sentence.

**`doc-expert` description repaired.** It had lost the `backend-documentation` half of a
"backend/frontend-documentation" shorthand, so only one of the two skills was named. Both
are named explicitly now.

### Fixed (frontmatter regression, inverted safety hook, two non-gating CI gates, 2026-08-29)

**Broken frontmatter now fails the build instead of failing silently at load time.** An
unescaped quote in the `description` of `technical-analyst` and `wiki-writer`, left by
the trigger-restoration pass in 15f4749, stopped both frontmatters parsing as YAML. Claude
Code loads such an agent with its name taken from the filename and silently drops every
other field, which cost both agents their description, model, colour and their whole
`tools` list, including the `Skill` entry the same commit had just added. The validator
did not catch it: `split_frontmatter()` returns raw text and `field()` reads it line by
line, so broken quoting still yields a plausible value. New `validate_frontmatter_yaml()`
gate runs `yaml.safe_load` over every `plugins/**/*.md` and reports the parse error.
Consequence for contributors: a `description:` containing an unescaped `"` fails CI. The
gate needs PyYAML, and reports an error rather than passing quietly when the import
fails.

**The Skill-tool gate no longer keys on a literal `## Skills` heading.** An agent whose
body tells it to load a skill must hold the `Skill` tool, or the instruction is inert and
the agent substitutes its own priors for the team standard with nothing surfaced. The
gate matched the heading spelling and so missed `developer-frontend`, whose body says
"Invoke the framework skill set" while its `tools` list had no `Skill` entry. It now
matches how a body actually refers to skills: `` `Skill` ``, "Skill tool", or "invoke the
... skill". Both the gate and `developer-frontend` fixed. Consequence for authors: writing
any of those phrasings without adding `Skill` to `tools` fails CI.

**`claude plugin validate` can fail the build.** The step wrapped the CLI in `|| echo`
under `continue-on-error`, and the failure step keyed only on the Python validator, so a
plugin Claude Code itself rejects still produced a green check. The step now propagates
its exit code and the failure step keys on both. A CLI that cannot run, as opposed to one
reporting a validation failure, is still reported rather than enforced, so an
authentication or install problem does not block unrelated pull requests.

**The safety hook's `rm` check parses the command instead of substring-matching.**
`hooks/scripts/pre-tool-safety.sh` matched the literal string `rm -rf /`, which gave it
an inverted profile, measured: `rm -fr /`, `rm -r -f /` and `rm --no-preserve-root -rf /`
all passed, while `rm -rf /tmp/scratch` was blocked. It now splits the command into
segments, unwraps `sudo`, `env`, `nohup` and similar wrappers, reads short and long flags
in any order, and compares each target against `/`, `~`, `$HOME` and a system-root list.
`/tmp` is deliberately not on that list. A 24-case regression matrix at
`hooks/tests/test-pre-tool-safety.sh` asserts both directions and runs in CI as the
"Safety hook regression matrix" step of the `Validate catalog` job.

**Description budget corrected in `CLAUDE.md`.** It documented a 12000-token gate. The
gate is `BUDGET_WARN = 13000`, under a `BUDGET_FAIL = 15000` platform ceiling.

### Changed (plugin migration, 2026-08-29)

**Distribution.** The registry is now an official Claude Code plugin marketplace.
`claude-catalog/` and `claude-marketplace/` are collapsed into `plugins/`, with
`.claude-plugin/marketplace.json` at the root and a `plugin.json` per plugin. Install with
`/plugin marketplace add` and `/plugin install`; updates arrive in the background. The
`setup-capabilities.sh` installer and the `SessionStart` git-diff sync hook are retired.

**Skills.** All 42 skills are converted from `haiku` subagents to Agent Skills at
`plugins/<plugin>/skills/<name>/SKILL.md`. `model`, `tools` and `color` are removed from
skill frontmatter. Six oversized skills are split into `references/`, bringing every
`SKILL.md` body under the 500-line guidance. Agents now load skills with the `Skill` tool;
four agents that need a skill on every run preload it via the `skills:` frontmatter field.

**Bundled references.** 123 references to `claude-catalog/docs/**` across 62 files are
rewritten to `${CLAUDE_PLUGIN_ROOT}/references/**`. Those paths previously did not resolve
at runtime, because the installer copied only agent files.

**Description budget.** Combined subagent descriptions drop from ~14200 tokens to ~10200,
against a 15000-token platform ceiling. Per-plugin enabling means a typical development
session now loads ~1900 tokens of descriptions instead of ~14200.

**Frontmatter.** `model: inherit` for user-facing agents, `opus` plus `effort: high` for
supervisors, challengers, auditors and deliberation personas, `sonnet` retained for
fan-out workers. Supervisors gain `experimental.cacheTtl: 1h`. The non-standard
`model_justification` field is removed; model rationale moves into an HTML comment.

**Deliberation.** The seven deliberation capabilities are moved to `opus`, matching what
`deliberative-decision-engine` already documented ("Default model tier is Opus for every
persona") but did not configure.

### Added

- `plugins/replatforming/skills/python-to-{java,angular,react}-migration-expert`, merged
  and converted from the retired `skill-registry` repository.
- `.github/scripts/validate_registry.py`, replacing `validate_catalog.py` and
  `validate_marketplace.py`. Gates the description budget, `SKILL.md` length, frontmatter
  correctness, reference-link resolution and `${CLAUDE_PLUGIN_ROOT}` path resolution.

### Removed

- `code-reviewer`. Superseded by `pr-review-toolkit@claude-plugins-official`.
- Per-capability `beta` and `stable` tiers. Versioning is semver on the plugin.
- `claude-marketplace/` in full, and the one-off bulk-edit scripts (moved to `archive/`).

## [Unreleased, earlier]
### Added
- **`refactoring-workflow/retrospective.md`** (new) — Workflow Retrospective protocol for `refactoring-supervisor`. Runs automatically after Phase 4 Step 6 PO sign-off (Step G). Synthesizes findings across all five phases from existing artifacts (no sub-agents dispatched), classifies issues by severity (`blocking / high / medium / low`), writes `docs/refactoring/retrospective.md`, and presents three choices: `close`, `iterate` (re-run from earliest affected phase), `defer-and-close`. Iteration loop has no cap; each cross-phase iteration produces a new retrospective.
- **`refactoring-workflow/cross-phase-iteration.md`** (new) — Cross-phase iteration protocol. When the retrospective routes to `iterate`, this doc drives re-running phases N through 4 in sequence, carrying the retrospective delta to each phase supervisor. Covers: entry-point calculation (earliest affected phase), archive policy (existing outputs renamed to `-archive-iter<N>/` before overwrite), Phase 4 re-run granularity (full from Step 0 if Phase 1/2 changed; Step 6 only if Phase 3 changed), cross-phase delta schema (`docs/refactoring/_meta/cross-phase-delta-iter<N>.json`), state management in `workflow-manifest.json`, and deliberation routing for contested adjustments.
### Changed
- **`refactoring-supervisor@3.3.0`** — two new reference docs added to the reference table (`retrospective.md`, `cross-phase-iteration.md`); description updated to mention Workflow Retrospective and cross-phase iteration.
- **`refactoring-workflow/per-phase-protocol.md`** — Step F (Phase 4): no longer ends the workflow on PO sign-off; routes to new Step G. **New Step G — Workflow Retrospective** added: auto-entry after Phase 4 sign-off, three HITL choices, loop-back after cross-phase iteration.
- **`refactoring-workflow/decision-rules.md`** — new section `## Retrospective and cross-phase iteration` with 11 decision rows covering: retrospective sign-off paths, close/iterate/defer-and-close options, blocking-issue override rule, Phase 4 re-run scope mapping, Phase 0 escalation, and cross-phase iteration cap recommendation.
- **`refactoring-workflow/supervisor-protocol.md`** — workflow phases table updated (Row G: Workflow Retrospective); added explanatory paragraphs for Workflow Retrospective, cross-phase iteration, and updated the "No Phase 5" + "Unimplemented phases" notes.
- **`bmad/workflows.json`** — new `retrospective` quality-gate entry in the `phases` array with `triggers`, `can_trigger_cross_phase_iteration`, and `cross_phase_iteration_reentry` fields.

### Added (old entry below)
- **`refactoring-workflow/supervisor-protocol.md`** — new reference doc for `refactoring-supervisor` containing: `## Pipeline state` (documents the `workflow-manifest.json` state mechanism, bootstrap protocol, and relationship with per-phase `pipeline-state.yaml`), `## Workflow phases` table (Phases 0–4 with supervisor, output root, status), `## Escalation triggers`, and `## Output format`. Completes the BMAD progressive-disclosure extraction for all 7 supervisor-protocol.md files.
- **`claude-catalog/evals/functional-analysis-supervisor/evals.json`** — added eval-002 (exports-only resume: detects complete analysis, offers export-only mode without re-running sub-agents) and eval-003 (missing `.indexing-kb/` guard: stops and asks user, does not auto-invoke indexing pipeline).
- **`claude-catalog/templates/new-use-case/evals/evals.json`** — eval stub template for new use cases (2 scenarios: primary full-pipeline + resume/partial-run).

### Changed
- **`README.md`** — updated repository structure block to include `bmad/`, `evals/`, `templates/new-use-case/`; agent count 83 → 87, skills count updated; added BMAD methodology layer section; fixed descriptions for `refactoring-supervisor` (Phases 0–5 → 0–4), `baseline-testing-supervisor` (Phase 5 → Phase 4 Step 6), `refactoring-tobe-supervisor` and `tobe-testing-supervisor` marked LEGACY (v2 only).
- **12 review findings fixed** — DAG accuracy (`baseline-runner.preceded_by` adds `service-collection-builder`; `functional-traceability-auditor.preceded_by` adds W2 workers as fallback predecessors when challenger is skipped), Phase 5 terminology cleaned from `baseline-testing-supervisor.md` and its evals, `refactoring-supervisor.md` body cleaned to Role + When to invoke + Reference docs only, `quick-start.md` Phase 5 refs fixed, LEGACY callouts added to legacy supervisor-protocol.md files, `functional-analysis-supervisor/triggers.json` negative disambiguation added.
- **`guida-operativa.pdf` and `pitch-claude-registry.pptx` regenerated** — updated to reflect 87 agents / 42 skills, BMAD methodology layer, Phases 0–4 workflow, LEGACY status of v2 supervisors, new-use-case scaffold.

### Added
- **BMAD methodology layer (`bmad/`).** New top-level directory implementing BMAD progressive disclosure, document-as-cache, workflow DAG, and scalability patterns while remaining fully Anthropic-validator-compliant. Contains: `bmad/workflows.json` (machine-readable workflow registry), `bmad/design/mapping.md` (canonical BMAD→Anthropic pattern decisions), `bmad/design/workflow-dag-draft.json` (dependency graph for all 87 pipeline agents), `bmad/scripts/backfill-dag.py` (DAG→catalog.json sync script).
- **`bmad` block in `catalog.json`.** 85 pipeline agents now carry a `bmad: {workflow, role, phase, wave, preceded_by[], followed_by[]}` block, making the full dependency graph machine-readable. Standalone agents carry an empty bmad block. Populated by `backfill-dag.py`.
- **`supervisor-protocol.md` reference docs** for all 6 phase supervisors and 2 legacy supervisors: `claude-catalog/docs/indexing/supervisor-protocol.md`, `docs/functional-analysis/supervisor-protocol.md`, `docs/technical-analysis/supervisor-protocol.md`, `docs/baseline-testing/supervisor-protocol.md`, `docs/deliberation/supervisor-protocol.md`, `docs/refactoring-tobe/supervisor-protocol.md`, `docs/tobe-testing/supervisor-protocol.md`. Each contains the full Decision rules, Escalation triggers, and Constraints sections extracted from the corresponding supervisor body.
- **Output-spec reference docs** for worker agents: `docs/indexing/module-documenter/output-spec.md`, `docs/indexing/synthesizer/output-spec.md`, `docs/functional-analysis/actor-feature-mapper/output-spec.md`, `docs/functional-analysis/user-flow-analyst/jsonl-output-spec.md`. These hold verbose output-format templates extracted from worker bodies.
- **New-use-case template** at `claude-catalog/templates/new-use-case/`: README (8-step guide), supervisor-template.md, worker-template.md, docs/supervisor-protocol.md, docs/dispatch-prompt-template.md, evals/triggers.json, catalog-entry-template.json. Enables adding a new workflow use case without modifying existing agents.
- **Eval suites** at `claude-catalog/evals/<supervisor>/triggers.json` for all 6 phase supervisors + key standalone agents. Each suite has ≥2 positive and ≥2 negative trigger tests.

### Changed
- **`legacy-body-baseline.json` cleared.** All 18 previously-over-limit agents were brought under 10 000 chars by extraction, leaving the baseline file holding only its `_comment` key. Superseded: neither that file nor the ratchet that read it exists today. The 10 000-character agent-body ceiling now lives in `AGENT_BODY_MAX_CHARS` in `.github/scripts/validate_registry.py`, where `validate_substance()` reports it with `warn()`. It does not fail the build.
- **18 supervisors and workers body-reduced** via BMAD progressive disclosure extraction. Bodies now contain only Role + When to invoke + Reference docs. Operational content lives in the corresponding `supervisor-protocol.md` reference doc. Agents: `indexing-supervisor`, `module-documenter`, `synthesizer`, `functional-analysis-supervisor`, `actor-feature-mapper`, `user-flow-analyst`, `technical-analysis-supervisor`, `code-quality-analyst`, `dependency-security-analyst`, `integration-analyst`, `resilience-analyst`, `state-runtime-analyst`, `baseline-testing-supervisor`, `deliberative-decision-engine`, `refactoring-tobe-supervisor`, `tobe-testing-supervisor`, `decomposition-architect`, `logic-translator`.

- **Document-as-cache operationalized in all 7 supervisor-protocol.md files.** Each file now includes a `## Pipeline state` section with: file path for `_meta/pipeline-state.yaml`, bootstrap protocol (read → detect state → decide skip/resume/rerun), update protocol (write after each wave), and the complete YAML schema for that phase (waves, agents, output targets, conditional fields). Covers: indexing, functional-analysis, technical-analysis, baseline-testing, deliberation (step-based schema), refactoring-tobe (legacy), tobe-testing (legacy).
- **Phase D quality pass — 32 agent files improved.** Developer cluster (9 agents): description trigger phrases replaced with realistic user utterances; When to invoke bullets rewritten as concrete trigger-action pairs; Do NOT use lines now name specific sibling agents. Quality cluster (5 agents): same improvements; `technical-analyst.md` When to invoke fully rewritten (previous version described indexing-supervisor work, not standalone analysis). Documentation cluster (4 agents): description triggers fixed (malformed in document-creator/presentation-creator); Do NOT use lines now name specific alternatives. Worker agents (14 baseline-testing + tobe-testing workers): Do NOT use lines now explicitly state "not for standalone use — invoked only as part of [supervisor-name] (Wave N)".
- **Phase E2 — artifact evals completed.** `technical-analysis-supervisor/evals.json` (3 scenarios: full pipeline, exports-only resume, missing KB stop), `baseline-testing-supervisor/evals.json` (3 scenarios: full pipeline, existing baseline gate, critical failure escalation), `deliberative-decision-engine/evals.json` (3 scenarios: English high-risk debate, Italian trigger, non-trigger guard).

### Changed (BMAD migration — version bumps)
- **`test-data-seeder` agent (new, beta).** Phase 4 Step 5.5 sub-agent of `refactoring-supervisor`. Loads a coherent cross-module dataset into a freshly-built TO-BE app so the Step 6 UI smoke gate can judge the app visually (empty grid vs. broken grid look identical to a reviewer). Auto-detects the project's migration tool — Liquibase, Flyway, Django fixtures, Rails seeds, EF Migrations, Knex, TypeORM, Prisma, sqlx, Diesel, goose, Alembic, or raw SQL — and writes seeds in the tool's native idempotent format, gated to a non-production profile. Restarts the backend and verifies via API smoke calls. Strictly generic across stacks. Files: `claude-catalog/agents/refactoring-tobe/test-data-seeder.md`, `claude-catalog/examples/test-data-seeder-example.md`, `claude-catalog/evals/test-data-seeder-eval.md`.
- **`test-data-seeding-standards` skill (new).** Merges the previously-separate `test-data-design-standards` and `database-migration-patterns` skills into a single co-invocable skill. Covers dataset design principles (pivot-entity model, lifecycle-state coverage, FK consistency rules, login-user spread, column-length safety checklist) and tool-specific injection patterns for 13 migration tools (Liquibase, Flyway, Django, Rails, EF Core, Knex, TypeORM, Prisma, sqlx, Diesel, goose, Alembic, raw SQL): auto-detection logic, idempotent insert templates, non-production profile gating, and FK-lookup patterns. Consumed by `test-data-seeder`. File: `claude-catalog/skills/testing/test-data-seeding-standards.md`.
- **Phase 4 Step 5.5 — Test Data Seeding** integrated into the replatforming workflow as the post-testing macro step between Step 5 (Hardening) and Step 6 (Final Validation / UI smoke gate). New reference doc `claude-catalog/docs/refactoring-workflow/phase-4-step-5-5-test-data-seeding.md` (hard gate, pre-step brief, post-step recap, manifest schema). The Step 6 UI smoke gate now explicitly lists Step 5.5 as a non-skippable precondition — an empty UI is visually indistinguishable from a broken UI, so the human-visual gate cannot judge an empty app. Updated: `phase-4-replatforming.md` (Step 5.5 section + gate-table row + sub-agents list), `phase-4-step-6-ui-smoke-gate.md` (precondition section), `constraints.md` (Step 5.5 non-skippable invariant), `agents/orchestration/refactoring-supervisor.md` (reference-docs table row for the new doc).
- **Body-length ratchet in `validate_catalog.py`.** The 10 000-char agent-body ceiling (Anthropic rubric §9) was made a hard error, with pre-existing offenders listed in `legacy-body-baseline.json` at their current size as a per-file cap, able to shrink but not grow. Superseded, and the strength of the gate was overstated even before that. `validate_catalog.py` and `legacy-body-baseline.json` were both removed in the plugin migration. What replaced them is `AGENT_BODY_MAX_CHARS = 10000` in `.github/scripts/validate_registry.py`, checked by `validate_substance()` against the agent body after frontmatter and raised through `warn()`. Warnings are printed in the pull-request comment and never set a non-zero exit code, so an oversized body is visible but not blocking. There is no per-file cap and no baseline file, so nothing stops an already-oversized body from growing further.
- `claude-catalog/docs/refactoring-workflow/decision-rules.md` — authoritative `refactoring-supervisor` decision table extracted from the supervisor body (grouped by bootstrap and pre-phase gates, phase status and the iteration loop, skip/resume/re-run, Phase 4 gating, deliberation routing).
- `claude-catalog/docs/refactoring-workflow/deliberation-integration.md` — activation paths, dispatch protocol, default policy and hard rules for routing decisions to `deliberative-decision-engine`, extracted from the supervisor body.
- `claude-catalog/docs/refactoring-workflow/constraints.md` — workflow-level invariants of `refactoring-supervisor` (orchestration boundaries, AS-IS/TO-BE rule, recap discipline, Phase-4 invariants), extracted from the supervisor body.
- `claude-catalog/docs/refactoring-workflow/phase-4-step-6-ui-smoke-gate.md` — Phase 4 Step 6 visual smoke-gate procedure (Playwright `smoke.spec.ts`, mandatory pre-sign-off user prompt) extracted from `refactoring-supervisor.md`; preserved verbatim from PR #40.
- `claude-catalog/docs/refactoring-tobe/backend-scaffolder-method.md` — backend-scaffolder's 8-step method extracted from the agent body to keep it under 10 000 chars after PR #40 added content.
- `claude-catalog/docs/refactoring-tobe/frontend-scaffolder-method.md` — frontend-scaffolder's method (app shell, core/shared layers, OpenAPI client, Streamlit translation rules) extracted from the agent body.
- `claude-catalog/docs/refactoring-tobe/phase4-challenger-checks.md` — phase4-challenger's ten adversarial checks extracted from the agent body.
- `claude-catalog/docs/tobe-testing/tobe-testing-challenger-checks.md` — tobe-testing-challenger's eight adversarial checks extracted from the agent body.

### Changed
- `refactoring-supervisor` body reduced from 24 384 chars to ~9 200 chars (62% cut) by extracting the Decision rules table, Deliberative decision integration prose, Constraints list, and (preserved from PR #40) the Phase 4 Step 6 UI smoke gate procedure into the new docs above. Marketplace bumped 3.2.1 → 3.2.2.
- `backend-scaffolder` (0.2.0 → 0.2.1): Method section extracted; body 10 204 → 6 456 chars.
- `frontend-scaffolder` (0.1.0 → 0.1.1): Method section extracted; body 10 993 → 6 100 chars.
- `phase4-challenger` (0.1.0 → 0.1.1): "Method — ten checks" section extracted; body 12 012 → 4 812 chars.
- `tobe-testing-challenger` (0.1.0 → 0.1.1): "The 8 checks" section extracted; body 10 547 → 4 718 chars.
- **BMAD migration — 18 agents body-reduced (patch bumps):** `indexing-supervisor` 2.0.1→2.0.2, `module-documenter` 2.0.0→2.0.1, `synthesizer` 2.0.0→2.0.1, `functional-analysis-supervisor` 3.0.1→3.0.2, `actor-feature-mapper` 2.0.0→2.0.1, `user-flow-analyst` 2.0.0→2.0.1, `technical-analysis-supervisor` 2.1.1→2.1.2, `code-quality-analyst` 2.0.0→2.0.1, `dependency-security-analyst` 2.0.0→2.0.1, `integration-analyst` 2.0.0→2.0.1, `resilience-analyst` 2.0.0→2.0.1, `state-runtime-analyst` 2.0.0→2.0.1, `baseline-testing-supervisor` 0.3.1→0.3.2, `deliberative-decision-engine` 0.1.1→0.1.2, `refactoring-tobe-supervisor` 0.3.1→0.3.2, `tobe-testing-supervisor` 0.1.1→0.1.2, `decomposition-architect` 0.2.0→0.2.1, `logic-translator` 0.2.0→0.2.1.

- **Cost optimisation: 14 agents switched from `model: opus` to `model: sonnet`.** Affected agents (all bumped by a patch version): `refactoring-supervisor` (3.2.0→3.2.1), `functional-analysis-supervisor` (3.0.0→3.0.1), `technical-analysis-supervisor` (2.1.0→2.1.1), `baseline-testing-supervisor` (0.3.0→0.3.1), `indexing-supervisor` (2.0.0→2.0.1), `refactoring-tobe-supervisor` (0.3.0→0.3.1), `tobe-testing-supervisor` (0.1.0→0.1.1), `deliberative-decision-engine` (0.1.0→0.1.1), and all 6 debate personas (`debate-proposer`, `debate-critic`, `debate-judge`, `debate-risk-reviewer`, `debate-operations-reviewer`, `debate-replatforming-specialist`). The meta-orchestrator `orchestrator` keeps `model: opus` because the catalog validator hard-requires it for deep task decomposition. The stale `model_justification:` frontmatter blocks (which argued for the opus tier) are removed from the converted agents — keeping them on a sonnet agent would have been misleading.

### Added
- **Iterative HITL loop for analysis phases (Phases 1–3).** New canonical specs at `claude-catalog/docs/refactoring-workflow/iteration-loop.md` and `phase-verification-report.md`. Each analysis phase now ends with a structured `approve / iterate / stop` prompt instead of one-shot proceed/revise. The user may run unbounded iterations with explicit adjustments before approving. The phase verification report (`_meta/phase-verification-report.md`) is the canonical HITL document the human reads to decide.
- **Phase 1 feature narrative (`00b-feature-narrative.md`).** New human-readable entry-point document written by `functional-analysis-supervisor` in Wave 3c. Plain-prose, feature-by-feature chapters explaining what the application does, who uses it, what triggers it, what happens. The narrative is intentionally complementary to the structured use-case catalogue: precise IDs live in `02-features.md` / `06-use-cases/`; the human story lives in `00b-feature-narrative.md`. Inserted at slot `00b-` (between `00-context.md` and `01-actors.md`) so existing numbering is preserved and downstream consumers (baseline-testing, refactoring-tobe) keep working.
- **Deliberation extended to Phases 1–3.** `claude-catalog/docs/deliberation/integration-replatforming.md` now includes a § "Decision points (Phases 1–3)" covering contested actor/feature/UC definitions, contested risk severities, contested test dispositions, and scope-of-iteration disputes. Triggered automatically when the user's iteration adjustments contain a debate trigger or when an adjustment conflicts with a prior sub-agent output and resolution is subjective.
- `build_context_graph.py`: builds evidence-backed context graph (nodes.jsonl, edges.jsonl) from bronze/silver KB; produces graph-quality-report.md
- `retrieve_context_bundle.py`: BFS traversal to build targeted context bundles for Phase 1/2 agents
- `validate_indexing_kb.py`: Phase 0 output validator; checks manifest, stack.json, evidence-ledger, large files, AS-IS purity; exit 0=PASS / 1=FAIL / 2=PASS_WITH_GAPS
- `validate_functional_analysis.py`: Phase 1 validator; checks confirmed UCs have evidence_ids, no TO-BE tokens; exit 0/1/2
- `validate_technical_analysis.py`: Phase 2 validator; checks findings have evidence_ids, high/critical findings have validation status, no prescriptive language; exit 0/1/2

### Changed
- `refactoring-supervisor` (Phase 1–3 iteration support): decision rules table extended to cover `approve / iterate / stop`, `Resume mode: iterate`, deliberation routing for contested adjustments, and iteration counter tracking. The supervisor now drives the iteration loop documented in `iteration-loop.md` between every analysis phase's Wave 3d (Phase 1) / Wave 3c (Phase 2) / Wave 3b (Phase 3) and the next phase.
- `functional-analysis-supervisor` (v3.0.0 — iterative analysis): adds Wave 3c (feature narrative — supervisor writes `00b-feature-narrative.md` directly) and Wave 3d (verification report — supervisor writes `_meta/phase-verification-report.md`). Exports are now gated on `approve` (no longer regenerated on every iteration). New decision rules for `Resume mode: iterate`, snapshot-before-overwrite, and deliberation routing on contested adjustments.
- `technical-analysis-supervisor` (v2.1.0 — iterative analysis): adds Wave 3c (verification report). Exports gated on `approve`. New decision rules for `Resume mode: iterate` and deliberation routing on contested severities / cross-domain assignments.
- `baseline-testing-supervisor` (v2.0.0 — iterative analysis): adds Wave 3b (verification report) and Wave 4 (iteration handling). Oracle is now an explicit guarded artifact — iteration deltas touching oracle scope require user confirmation. No exports to gate (Phase 3 has no PDF/PPTX) but iteration loop applies the same `approve / iterate / stop` HITL.
- `docs/refactoring-workflow/per-phase-protocol.md`: Step E recap updated to surface iteration number and verification-report path. New Step E.5 (mandatory verification report for Phases 1–3) and rewritten Step F (the canonical iteration loop with `approve / iterate / stop`, structured delta capture, snapshot-before-overwrite, and optional deliberation routing). Phase 0 retains its one-shot confirmation; Phase 4 retains its per-step Step 3 sub-loop.
- `docs/functional-analysis/output-layout.md`: added `00b-feature-narrative.md` to the layout tree with full canonical structure spec and hard rules. Added `_meta/iteration-log.jsonl`, `_meta/phase-verification-report.md`, `_meta/snapshots/` to the `_meta/` layout. Numbering of existing artifacts is unchanged.
- `docs/functional-analysis/phase-plan.md`: added Wave 3c (narrative), Wave 3d (verification report), and Wave 4 (iteration handling). Re-dispatch mapping (which sub-agents re-run for which adjustment target) documented. Export Wave moved from "always ON at end" to "gated on approve".
- `docs/technical-analysis/phase-plan.md`: added Wave 3c (verification report) and Wave 4 (iteration handling). Export Wave gated on `approve`. Phase-2 customization of the canonical verification-report structure documented.
- `docs/baseline-testing/phase-plan.md`: added Wave 3b (verification report) and Wave 4 (iteration handling). Oracle-snapshot regeneration explicitly requires user confirmation in the iteration delta.
- `docs/deliberation/integration-replatforming.md`: new § "Decision points (Phases 1–3)" with the per-phase decision points routed to `deliberative-decision-engine` from inside the iteration loop.
- Phase 2 W1 sub-agents (code-quality-analyst, state-runtime-analyst, dependency-security-analyst, data-access-analyst, integration-analyst, performance-analyst, resilience-analyst, security-analyst): grounding policy added; raw JSONL findings written before markdown; every finding requires evidence_ids; high/critical require verified/requires_validation status
- `risk-synthesizer` updated: merges raw JSONL into normalized/technical-findings.jsonl + risk-register.jsonl + risk-evidence-matrix.csv; Gold synthesis rule enforced (no new findings)
- Phase 1 sub-agents (actor-feature-mapper, ui-surface-analyst, io-catalog-analyst, user-flow-analyst, implicit-logic-analyst): all updated with grounding policy; write raw JSONL to raw/ before markdown; normalized JSONL outputs with evidence_ids; confirmed UCs require evidence_ids
- `module-documenter` updated: primary output `silver/module-summaries.jsonl` with `evidence_ids`; large file awareness via `bronze/large-file-chunks.jsonl`; grounding instruction added (check large-files.jsonl before reading, cite chunks for large files, write gaps to silver/gaps.jsonl); JSONL schema updated with `is_large_file` and `chunk_ids_used` fields; `silver/assumptions.jsonl` added to output targets
- `business-logic-analyst` updated: primary outputs `silver/business-rules.jsonl` + `silver/validation-rules.jsonl` + `silver/state-machines.jsonl` with `evidence_ids`; grounding instruction added (cite chunk_id for large files, speculative inference → low confidence, missing evidence → gaps.jsonl); inline `business-rules.jsonl` JSONL schema added
- `data-flow-analyst` updated: primary outputs `silver/data-flows.jsonl` + `silver/integration-points.jsonl`; bronze outputs for `config-env-index.jsonl` + `io-boundaries.jsonl`; grounding instruction added with direction field (`inbound|outbound|bidirectional`) and large-file chunk citation
- `streamlit-analyzer` updated: primary outputs `silver/framework-findings.jsonl` + `bronze/ui-surfaces.json` with `evidence_ids`; grounding instruction added (emit ui_surface evidence records, track session_state reads/writes across pages)
- `indexing-supervisor` updated for evidence-first Phase 0: grounding policy reference, large-file-policy reference, evidence-ledger constraint, indexing-auditor (Wave 4a) added, coverage gate, updated HITL format
- `codebase-mapper@2.0.0` (beta): primary outputs now in `bronze/` — adds `bronze/file-inventory.jsonl`, `bronze/large-files.jsonl`, `bronze/large-file-chunks.jsonl`, `bronze/parse-errors.jsonl`, `bronze/file-hashes.json`, `bronze/symbol-index.jsonl`, `bronze/test-inventory.jsonl`; evidence record emission to `evidence-ledger.jsonl` (kind: source_file, source_symbol, source_chunk); large-file policy integration (>800 lines / >150 KB threshold); `02-structure/` retained as backward-compat copy only on existing KBs. `output-templates.md` updated with bronze/ JSONL record templates for file-inventory, large-files, and large-file-chunks.
- `dependency-analyzer@2.0.0` (beta): primary outputs in `bronze/` (`bronze/import-graph.json`, `bronze/dependency-locks.json`); evidence record emission for each external dependency (kind: dependency); `03-dependencies/` retained as backward-compat copy only on existing KBs.
- `synthesizer@2.0.0` (beta): primary outputs in `gold/` (`gold/system-overview.md`, `gold/bounded-context-hypothesis.md`, `gold/complexity-hotspots.md`, `gold/unresolved-gaps.md`); Gold synthesis rule enforced — no new claims beyond bronze/silver content; `gold/unresolved-gaps.md` aggregates all gaps from `silver/gaps.jsonl`; `08-synthesis/` retained as backward-compat copy only on existing KBs.
- `functional-analysis-supervisor@2.0.0` (beta): evidence-grounded Phase 1 — stack.json canonical path updated from `02-structure/` to `bronze/`; evidence-ledger.jsonl and bronze/silver/ tiers added as primary evidence sources; `functional-traceability-auditor` registered as always-ON Wave 3b; grounding policy constraint added to all sub-agent dispatch prompts; traceability-auditor FAIL verdict added to decision rules; `normalized-output-schema.md` added to reference docs table.
- `docs/functional-analysis/output-layout.md`: added Normalized JSONL artifacts section with use-case-candidates.jsonl and functional-gaps.jsonl key schemas.
- `docs/functional-analysis/phase-plan.md`: Wave 3b (`functional-traceability-auditor`, always ON) added after Wave 3; gap closure loop added before HITL; Wave 3.5 final report updated to new HITL format with traceability/challenger verdict and gap counts; stack.json path updated to bronze/.
- `docs/functional-analysis/dispatch-prompt-template.md`: grounding policy injection block added (must be prepended to every sub-agent dispatch prompt); stack.json path updated to bronze/.

### Added
- `docs/indexing/context-graph-schema.md` — Evidence-backed Context Graph node/edge schema and context bundle format
- `docs/functional-analysis/normalized-output-schema.md` — JSONL schemas for Phase 1 normalized artifacts (use-case-candidates, feature-candidates, actor-candidates, business-rules, functional-gaps, uc-evidence-matrix, functional-traceability-audit)
- `docs/technical-analysis/normalized-output-schema.md` — JSONL schemas for Phase 2 normalized artifacts (technical-findings, risk-register, technical-gaps, risk-evidence-matrix, technical-evidence-audit)
- `docs/indexing/grounding-policy.md` — No Evidence, No Claim contract for Phase 0 agents
- `docs/indexing/evidence-ledger-schema.md` — central evidence ledger schema and citation rules
- `docs/indexing/large-file-policy.md` — large file outline/chunk/evidence strategy and thresholds
- Bronze KB builder scripts in `claude-catalog/scripts/indexing/`: `build_index_manifest.py`, `build_file_inventory.py`, `build_symbol_index.py`, `build_import_graph.py`, `build_config_env_index.py`, `build_io_boundaries.py`, `build_test_inventory.py`, `build_large_file_index.py` — deterministic scripts that produce `bronze/` KB artifacts with no external dependencies
- `technical-evidence-auditor` sub-agent: always-ON Wave 3b auditor for Phase 2; validates evidence grounding (every finding must have evidence_ids, high/critical must be verified), AS-IS purity, separation of concerns; produces PASS/PASS_WITH_GAPS/FAIL verdict
- `functional-traceability-auditor` sub-agent: always-ON Wave 3b auditor for Phase 1; validates evidence traceability (all confirmed UCs must have evidence_ids), negative space (UI surfaces → UC mapping), and AS-IS purity; produces PASS/PASS_WITH_GAPS/FAIL verdict
- `indexing-auditor` sub-agent: reads Bronze/Silver/Gold KB and evidence-ledger.jsonl to find coverage gaps, orphan files, large files without chunk coverage, AS-IS purity violations; produces PASS/PASS_WITH_GAPS/FAIL verdict before Phase 0 HITL
- Evidence-first analysis contract: no evidence, no claim across Phases 0–2
- Bronze/Silver/Gold indexing KB structure replacing numbered directories
- Central evidence ledger (`evidence-ledger.jsonl`) for cross-phase citation
- Large file handling: outline→chunk→evidence strategy; large/huge/giant thresholds
- Bronze KB deterministic scripts (8 scripts in `claude-catalog/scripts/indexing/`)
- Context graph + context bundle retrieval scripts
- Normalized JSONL artifact layer for Phases 1 and 2
- HITL gate now shows validator/auditor/graph verdicts and unresolved gaps
- Eval scenarios for hallucination, omission, large-file, and graph-orphan traps (`evals/indexing-pipeline-eval.md`)
- **`guida-operativa.tex`** — sorgente LaTeX della guida operativa completa (v2.0, italiano). Riscrittura integrale del precedente PDF: struttura a 4 parti (Visione d'insieme, Contribuire, Capability, Strumenti di contorno), documenta tutte le 83 capability per area funzionale partendo dalle più complesse (refactoring-supervisor, deliberative-decision-engine, pipeline Phase 0–4), copre hooks, MCP, script operativi, template, governance e anti-pattern. Compilabile con `pdflatex guida-operativa.tex` o `pandoc guida-operativa.tex -o guida-operativa.pdf --pdf-engine=pdflatex`.

### Changed
- `technical-analysis-challenger` enhanced with Check 7: normalized output audit — verifies technical-findings.jsonl exists and all entries have evidence_ids
- `functional-analysis-challenger` enhanced with Check 7: evidence quality audit — scans use-case-candidates.jsonl for confirmed UCs without evidence_ids, and verifies large file chunks appear in Phase 1 claims
- `docs/functional-analysis/normalized-output-schema.md` — JSONL artifact schemas for Phase 1 normalized outputs
- `docs/technical-analysis/normalized-output-schema.md` — JSONL artifact schemas for Phase 2 normalized outputs
- `docs/functional-analysis/output-layout.md` — added normalized/ and raw/ subdirectories
- `docs/technical-analysis/output-layout.md` — added normalized/ and raw/ subdirectories
- `indexing-supervisor@2.0.0` (beta) — adds Bronze/Silver/Gold KB layout, indexing-auditor dispatch, coverage gate, grounding policy injection, updated HITL gate format
- `docs/indexing/phase-plan.md` — adds Phase 4a (indexing-auditor) and gap closure loop
- `docs/indexing/manifest-spec.md` — updates stack.json canonical path to bronze/stack.json
- `docs/indexing/sub-agents-catalog.md` — KB layout migrated to Bronze/Silver/Gold/Graph structure; stack.json canonical path updated to bronze/stack.json
- Phase 0–2 supervisors now require evidence-backed claims; grounding policy injected in all dispatches
- `stack.json` canonical path: `.indexing-kb/02-structure/stack.json` → `.indexing-kb/bronze/stack.json`
- Phase 1 functional analysis outputs now include `normalized/` JSONL alongside existing markdown
- Phase 2 technical analysis outputs now include `normalized/` JSONL alongside existing markdown
- HITL gates on Phases 0–2 now surface validator/auditor/graph verdicts before advancing
- `refactoring-supervisor` updated: pre-phase-advancement gate reads auditor/validator verdicts; Phase 4 must consume normalized JSONL artifacts
- **`deliberative-decision-engine@0.1.0` (beta) — multi-agent debate / deliberative-decision mode.** Top-level orchestrator (opus) that drives a 7-step deliberation pipeline (Step 0 trigger detection + task classification → Step 1 decision framing → Step 2 independent drafts in parallel, anti-anchoring → Step 3 neutral structured evidence summary → Step 4 challenge round (1 or 2) → Step 5 rebuttal round → Step 6 final-decision strategy selection + commit) for complex / high-stakes / irreversible / replatforming-relevant decisions. Two activation paths: explicit user prose trigger via the IT/EN lexicon (`decidi con dibattito`, `usa modalità dibattito`, `usa multi-agente`, `fai criticare la decisione`, `valuta pro e contro`, `fammi una decisione robusta`, `debate mode`, `multi-agent debate`, `deliberative decision`, `red team this decision`, `decision review`, ...) at confidence ≥ 0.7, OR programmatic flag `decisionMode: deliberative` (or `useDeliberativeDecision: true`) in the dispatch JSON. Default policy: 5 personas, 1 challenge round (2 for high/irreversible), Opus tier for every persona, structured evidence summary, mandatory dissent preservation, `auto` strategy selection, `local_transactional` commit by default. Supports five final-decision strategies (`majority_vote`, `confidence_weighted_vote`, `consensus`, `judge_arbitration`, `human_arbitration`) selected per task type, risk level, and unresolved-objection count. Supports four commit protocols (`none`, `local_transactional`, `raft`, `pbft`); `raft` and `pbft` are clean extension points and **must not be faked** — when no adapter is registered, the engine falls back to `local_transactional` and records the gap. Full audit artefact tree at `<repo>/.deliberation-kb/<trace-id>/` (decision brief, drafts, evidence summary, challenge rounds, rebuttals, final decision, manifest, triggers record). Sensitive-content redaction baked in. Hard rule: **never silently fall back to a single-agent answer** when deliberation was requested but cannot complete — fail with a clear failure artefact instead.
- **`debate-proposer@0.1.0` (beta)** — Primary Architect / Proposer persona (opus) for `deliberative-decision-engine`.
- **`debate-critic@0.1.0` (beta)** — Skeptical Critic persona (opus); owns assumption-audit, failure-mode enumeration, edge-case sweep, second-order check, evidence audit.
- **`debate-replatforming-specialist@0.1.0` (beta)** — Migration / Replatforming Specialist persona (opus); evaluates 14 migration criteria including sequencing, cutover, rollback, data migration, integration risk, reversibility, modernisation vs lift-and-shift.
- **`debate-risk-reviewer@0.1.0` (beta)** — Security / Compliance / Risk Reviewer persona (opus); GDPR/HIPAA/PCI/SOX/contractual review with explicit `riskFlags.requiresJudgeArbitration` / `requiresHumanArbitration` authority.
- **`debate-operations-reviewer@0.1.0` (beta)** — Operations / Reliability Reviewer persona (opus); SLO, capacity, observability, RTO/RPO, partial-failure modes, cost-of-operation.
- **`debate-judge@0.1.0` (beta)** — Neutral judge persona (opus) with two modes: SUMMARISER (Step 3, must NOT recommend) and ARBITRATOR (Step 6, must explicitly address every unresolved high/critical objection in `unresolvedObjectionsAddressed` — engine rejects judge outputs that drop one).
- **`claude-catalog/docs/deliberation/`** — 7 reference docs read on demand by the engine: `trigger-lexicon.md` (IT/EN trigger lexicon, scoring rules, false-positive guards), `schemas.md` (authoritative JSON schemas for every artefact), `strategy-selection.md` (final-decision strategy selection rules + commit-protocol selection), `commit-protocol.md` (`local_transactional` default + `raft` / `pbft` extension-point contracts), `dispatch-templates.md` (per-persona dispatch prompt boilerplate for Steps 2/3/4/5/6), `output-layout.md` (audit-trail tree + redaction conventions), `integration-replatforming.md` (Phase-4 decision points routed to deliberation; programmatic invocation contract).

### Changed
- `docs/indexing/sub-agents-catalog.md` — KB layout migrated to Bronze/Silver/Gold/Graph structure; stack.json canonical path updated to bronze/stack.json
- **`refactoring-supervisor.md`** gains a `## Deliberative decision integration` section, six new rows in the decision-rules table covering the trigger-detection paths and failure-handling, and a new entry in the `## Reference docs` table pointing to `claude-catalog/docs/deliberation/integration-replatforming.md`. Default supervisor behaviour stays single-agent — deliberation is invoked only when the user explicitly requests it (prose at confidence ≥ 0.7), the dispatch JSON sets `decisionMode: "deliberative"`, or the supervisor's own self-escalation rule fires (irreversible / production-impacting / compliance-sensitive Phase-4 decision). When deliberation returns `pending_human_approval` the supervisor halts forward progress at the existing HITL gate; when it returns `failed_insufficient_drafts` the supervisor surfaces the failure and asks the user how to proceed — never silently substitutes a single-agent answer.
- **5 agents (~10 k chars) trimmed via the supervisor-extraction recipe** — seventh and final sweep, run as 5 parallel extractions. All 5 now under the 10 000-char rubric ceiling.
  - `baseline-testing/benchmark-writer` 10 455 → 8 773 (−16%) — 1 ref doc: `benchmark-templates.md`.
  - `functional-analysis/implicit-logic-analyst` 10 416 → 6 045 (−42%) — 1 ref doc: `detection-and-output.md`.
  - `indexing/dependency-analyzer` 10 336 → 6 011 (−42%) — 1 ref doc: `detection-patterns.md`.
  - `technical-analysis/technical-analysis-challenger` 10 251 → 7 180 (−30%) — 1 ref doc: `output-templates.md`.
  - `technical-analysis/state-runtime-analyst` 10 087 → < 10 000 — 1 ref doc: `file-writing-rationale.md`.

  **End state**: validator went from 45 warnings (iter 0) to 6 (post-iter 7). Of those 6: 2 are outside the scope of this cleanup (the deliberation extension landed during iter-1 / iter-3 — `refactoring-supervisor` regrew with deliberation integration; `deliberative-decision-engine` is new), and 4 are accepted soft warnings on agents whose decision-logic density forbids further extraction per the recipe (`refactoring-tobe-supervisor`, `tobe-testing-supervisor`, `decomposition-architect`, `logic-translator` — all under the ≤12k tolerance threshold).

- **8 agents (10.5–11 k chars) trimmed via the supervisor-extraction recipe** — sixth sweep, run as 8 parallel extractions. All 8 now under the 10 000-char rubric ceiling.
  - `functional-analysis/functional-analysis-supervisor` 11 039 → 9 384 (−15%) — extended `docs/functional-analysis/output-layout.md` with manifest schema, new `docs/functional-analysis/sub-agents.md`.
  - `functional-analysis/ui-surface-analyst` 10 973 → 8 372 (−24%) — 1 ref doc: `output-templates.md`.
  - `baseline-testing/integration-test-writer` 10 962 → < 10 000 — 1 ref doc: `test-module-template.md`.
  - `tobe-testing/backend-test-writer` 10 923 → 7 756 (−29%) — 1 ref doc: `test-patterns.md`.
  - `orchestration/orchestrator` 10 665 → 9 573 (−10%) — 1 ref doc: `dispatch-and-synthesis.md`.
  - `tobe-testing/frontend-test-writer` 10 630 → 6 680 (−37%) — 2 ref docs: `component-test-patterns.md`, `e2e-playwright-patterns.md`.
  - `baseline-testing/usecase-test-writer` 10 615 → 9 020 (−15%) — 2 ref docs: `test-module-template.md`, `bug-found-policy.md`.
  - `indexing/business-logic-analyst` 10 550 → 6 725 (−36%) — 2 ref docs: `detection-patterns.md`, `output-schemas.md`.

- **8 agents (~11 k chars) trimmed via the supervisor-extraction recipe** — fifth sweep, run as 8 parallel extractions. All 8 now under the 10 000-char rubric ceiling.
  - `technical-analysis/security-analyst` 11 757 → 9 068 (−23%) — 1 ref doc: `output-templates.md`.
  - `quality/registry-auditor` 11 682 → 8 922 (−23%) — 2 ref docs: `rubric-checklists.md`, `output-report-template.md`.
  - `functional-analysis/io-catalog-analyst` 11 678 → 6 108 (−48%) — 2 ref docs: `output-templates.md`, `method-details.md`.
  - `technical-analysis/risk-synthesizer` 11 626 → 7 586 (−35%) — 2 ref docs: `risk-register-schemas.md`, `output-templates.md`.
  - `tobe-testing/equivalence-synthesizer` 11 584 → 7 885 (−32%) — 2 ref docs: `equivalence-report-template.md`, `readme-and-context-templates.md`.
  - `baseline-testing/service-collection-builder` 11 423 → 7 707 (−33%) — 2 ref docs: `postman-template.md`, `output-templates.md`.
  - `technical-analysis/data-access-analyst` 11 098 → 8 065 (−27%) — 2 ref docs: `output-templates.md`, `file-writing-rule.md`.
  - `tobe-testing/tobe-test-runner` 11 073 → ~6 200 (−44%) — 2 ref docs: `execution-stages.md`, `output-templates.md`.

- **8 agents (12–13 k chars) trimmed via the supervisor-extraction recipe** — fourth sweep, run as 8 parallel extractions. All 8 now under the 10 000-char rubric ceiling.
  - `indexing/codebase-mapper` 12 808 → 6 234 (−51%) — 3 ref docs under `docs/indexing/codebase-mapper/`: `classification-tables.md`, `stack-detection-markers.md`, `output-templates.md`.
  - `baseline-testing/baseline-testing-supervisor` 12 765 → 9 963 (−22%) — 2 new ref docs at `docs/baseline-testing/`: `manifest-schema.md`, `wave-overview.md` (alongside the 5 existing iter-7 docs).
  - `tobe-testing/security-test-writer` 12 625 → 8 739 (−31%) — 4 ref docs under `docs/tobe-testing/security-test-writer/`: `test-templates.md`, `owasp-matrix.md`, `zap-baseline.md`, `output-doc-template.md`.
  - `refactoring-tobe/migration-roadmap-builder` 12 567 → ~8 600 (−31%) — 2 ref docs: `roadmap-template.md`, `examples.md`.
  - `indexing/data-flow-analyst` 12 510 → 5 841 (−53%) — 2 ref docs under `docs/indexing/data-flow-analyst/`: `detection-patterns.md`, `output-schemas.md`.
  - `baseline-testing/baseline-challenger` 12 437 → 9 228 (−26%) — 1 ref doc: `output-report-template.md`.
  - `technical-analysis/technical-analysis-supervisor` 12 283 → ~9 900 (−19%) — extended `docs/technical-analysis/output-layout.md` with `## Manifest contract`, new `docs/technical-analysis/sub-agents.md`.
  - `functional-analysis/user-flow-analyst` 12 113 → 9 331 (−23%) — 3 ref docs under `docs/functional-analysis/user-flow-analyst/`: `use-case-template.md`, `mermaid-templates.md`, `file-writing-rule.md`.

### Changed
- **9 medium agents (13–16 k chars) trimmed via the supervisor-extraction recipe** — third sweep, run as 9 parallel extractions. Closes 6 of 9 body-length warnings; the remaining 3 are soft warnings (dense decision logic, accepted per the "≤12k tolerance" rule):
  - `baseline-testing/baseline-runner` 15 541 → 8 442 (−46%) — 3 ref docs under `docs/baseline-testing/baseline-runner/`: `output-schemas.md`, `failure-policy.md`, `execution-stages.md`.
  - `refactoring-tobe/api-contract-designer` 15 499 → 8 926 (−42%) — 3 ref docs: `openapi-template.md`, `adr-template.md`, `output-templates.md`.
  - `refactoring-tobe/frontend-scaffolder` 15 433 → < 10 000 — 4 ref docs: `workspace-config.md`, `code-skeletons.md`, `streamlit-translations.md`, `app-shell.md`.
  - `refactoring-tobe/refactoring-tobe-supervisor` 14 419 → 11 251 (−22%, soft warning) — 3 new ref docs at `docs/refactoring-tobe/`: `inputs-and-flags.md`, `manifest-schema.md`, `sub-agents-roster.md` (alongside the 5 existing iter-6 docs).
  - `refactoring-tobe/phase4-challenger` 14 072 → 9 856 (−30%) — 2 ref docs: `checklist-templates.md`, `output-report-template.md`.
  - `refactoring-tobe/logic-translator` 13 907 → 10 493 (−25%, soft warning) — ref docs under `docs/refactoring-tobe/logic-translator/`.
  - `developers/developer-frontend` 13 711 → < 10 000 (−30%) — 2 ref docs under `docs/developers/developer-frontend/`: `per-framework-conventions.md`, `output-templates.md`.
  - `tobe-testing/tobe-testing-supervisor` 13 136 → 11 222 (−15%, soft warning) — extended `docs/tobe-testing/output-layout.md` with `## Manifest schema`, new `docs/tobe-testing/sub-agents.md`.
  - `documentation/wiki-writer` 13 035 → 9 748 (−31%) — 2 ref docs under `docs/documentation/wiki-writer/`: `page-templates.md`, `output-rules.md`.

  Same pattern as iter-2: each agent body keeps only `## Role`, `## When to invoke`, `## Reference docs` (anchor table), `## Inputs (from supervisor)`, `## Method` (decision logic), `## Outputs` (compressed), `## Stop conditions`, `## Constraints`. All output templates / schemas / boilerplate moved verbatim to ref docs. No content invented.

### Changed
- **5 large agents (17–19 k chars) trimmed via the supervisor-extraction recipe** — second sweep of the body-length cleanup, applied in parallel to closes 4 of the 5 body-length warnings (one stays at 11 218 — soft warning, dense decision logic):
  - `refactoring-tobe/hardening-architect` 19 133 → 9 624 (−50%) — 3 ref docs under `docs/refactoring-tobe/hardening-architect/`: `backend-config-templates.md`, `frontend-config-templates.md`, `adr-and-output-templates.md`.
  - `refactoring-tobe/decomposition-architect` 17 963 → 11 218 (−36%, soft warning accepted) — 3 ref docs: `output-templates.md`, `bounded-context-examples.md`, `adr-template.md`.
  - `refactoring-tobe/data-mapper` 17 906 → < 10 000 — 3 ref docs: `entity-templates.md`, `liquibase-template.md`, `output-templates.md`.
  - `indexing/indexing-supervisor` 17 431 → 6 365 (−64%) — 4 ref docs under `docs/indexing/`: `phase-plan.md`, `dispatch-prompt-template.md`, `manifest-spec.md`, `sub-agents-catalog.md`.
  - `refactoring-tobe/backend-scaffolder` 17 207 → < 10 000 — 5 ref docs: `pom-template.md`, `package-layout.md`, `code-skeletons.md`, `error-and-security.md`, `application-yml-template.md`.

  Each agent body now keeps only `## Role`, `## When to invoke`, `## Reference docs` (anchor table), `## Inputs (from supervisor)` (workers), `## Method` (decision logic), `## Outputs` (compressed), `## Stop conditions`, `## Constraints`. All output templates, ADR skeletons, code boilerplate, JSON/YAML schemas, and example tables moved verbatim to ref docs. No content invented.

- **`refactoring-supervisor` body trimmed from 68 780 → 14 649 chars (−79%) via the supervisor-extraction recipe.** Largest extraction ever applied to this registry (the previous record holder was the 38k → 16k extraction of `refactoring-tobe-supervisor`). Closes the structural rubric warning ("missing `## When to invoke`") and reduces the body-length warning from "68k chars" — drastically over the 10k-char ceiling — to "14.6k". Six reference docs created under `claude-catalog/docs/refactoring-workflow/`:
  - `bootstrap-protocol.md` — Phase 0 of the workflow's own bootstrap (per-phase detection table, HITL prompts, sub-state `complete-but-exports-missing` for Phase 1/2).
  - `schematics.md` — verbatim pre-phase ASCII schematics for Phase 0–4 (paste into Step A of the per-phase protocol).
  - `per-phase-protocol.md` — Steps A–F + the Phase 4 driving model + per-step recap shapes (gate steps, Step 2 per-feature, Step 3 sub-loop convergence, end-of-Phase-4).
  - `workflow-manifest-spec.md` — JSON schema for `<repo>/docs/refactoring/workflow-manifest.json` + update rules.
  - `phase-4-replatforming.md` — Phase 4 goal, driver, sub-agents, inputs, output roots, the 7-step structure, hard gates, and intentional non-goals.
  - `activation-examples.md` — user phrasings that route to this supervisor.
  The supervisor body now keeps only `## Role`, `## When to invoke` (newly added — closes the rubric warning), `## Reference docs` table, `## Workflow phases (summary)`, `## Decision rules`, `## Escalation triggers`, `## Constraints`, `## Output format`. Validates the extraction recipe end-to-end on the largest deferred supervisor in the registry.

### Added
- **Optional `scripts/` directory pattern for skills, documented in `how-to-write-a-capability.md`** under § "Deterministic helpers". Codifies the "Claude orchestrates, the code executes" principle from the Anthropic skill specification: deterministic, repeatable, calculable logic (schema validation, naming-convention regex, counts, parsing) belongs in executable scripts, not in textual instructions the model interprets each time. Layout is `claude-catalog/skills/<topic>/<name>/scripts/{README.md, <script>.{py,sh,...}}`. The skill remains read-only (`tools: Read`); the consuming agent runs the script via its own `Bash` tool. The scripts/README.md is mandatory and must document invocation, inputs, outputs, and exit codes. The validator's `iter_capability_files()` already excludes `scripts/` (added in the progressive-disclosure PR). New `review-checklist.md` § skill-specific entries (under §11) check the README and the body's Bash recipe linkage. Closes the gap identified by the Anthropic auto-improving-agents review: "logic that is repeatable should not live in prose".

### Changed
- **Promotion `beta → stable` policy gains a fast path: convergence (Criterion B).** `release-process.md` § "Promotion: beta → stable" used to require ≥2 projects + ≥30 days uniformly (now Criterion A). Criterion B promotes immediately when ≥2 independent project specializations under different `.claude/agents/` introduce the same modification to a beta capability — convergence across projects is a stronger signal than calendar time and waiting out 30 days delays adopting a fix two teams have already identified. The PR must cite both specializations with paths and the shared diff hunk. `review-checklist.md` gains a new **§10 Promotion-specific checks** that enforces criterion declaration and evidence (existing skill-specific section renumbered to §11). Closes the gap identified by the Anthropic auto-improving-agents review: "convergence between users is a stronger maturity signal than time on shelf, and the registry did not capture it".

### Added
- **Progressive disclosure section in `how-to-write-a-capability.md` § "Skills — when and how to use them"**, documenting the Anthropic three-level loading model (frontmatter / SKILL body / `references/`) and the optional directory layout `claude-catalog/skills/<topic>/<skill-name>/{<skill-name>.md, references/*.md}`. Soft cap on body length: 3 000 words. Hard cap: 5 000 words (Anthropic limit). Closes the gap identified by the Anthropic auto-improving-agents review: "the registry's larger skills load all content every time, with no pattern for splitting reference material".
- **`iter_capability_files()` helper in `.github/scripts/validate_catalog.py`** that excludes `references/` and `scripts/` subdirectories from capability scanning. All 9 `rglob("*.md")` call sites in the validator now use this helper. Required for the directory layout above so that `references/*.md` and `scripts/*.md` (introduced in the upcoming optional-`scripts/` PR) are not validated as capabilities. Behaviour for the existing flat layout (`<topic>/<name>.md`) is unchanged.

### Changed
- **Promotion `beta → stable` policy gains a fast path: convergence (Criterion B).** `release-process.md` § "Promotion: beta → stable" used to require ≥2 projects + ≥30 days uniformly (now Criterion A). Criterion B promotes immediately when ≥2 independent project specializations under different `.claude/agents/` introduce the same modification to a beta capability — convergence across projects is a stronger signal than calendar time and waiting out 30 days delays adopting a fix two teams have already identified. The PR must cite both specializations with paths and the shared diff hunk. `review-checklist.md` gains a new **§10 Promotion-specific checks** that enforces criterion declaration and evidence (existing skill-specific section renumbered to §11). Closes the gap identified by the Anthropic auto-improving-agents review: "convergence between users is a stronger maturity signal than time on shelf, and the registry did not capture it".

### Added
- **`claude-catalog/ANTI-PATTERNS.md`** — negative-knowledge log for the registry. Every deprecation PR must now leave an entry here recording what was tried, why it failed, what replaced it, and the **Do not retry unless** preconditions. Survives the 90-day removal window so future contributors proposing a similar capability can see the precedent. The deprecation rule in `GOVERNANCE.md` and a new section 9 in `review-checklist.md` enforce the lookup at review time. Closes the gap where the rationale for a deprecated capability disappeared together with the file 90 days after the deprecation notice.

### Changed
- **`GOVERNANCE.md` deprecation rule** rewritten to require an `ANTI-PATTERNS.md` entry as part of the deprecation PR (not a follow-up).
- **`review-checklist.md`** — new **§9 Anti-pattern check** added before the existing skill-specific section (renumbered to §10). Reviewers must search `ANTI-PATTERNS.md` for the proposed role's keywords and either confirm no precedent or explicitly satisfy the precedent's `Do not retry unless` clause.
- **README files** (`README.md`, `claude-catalog/README.md`) updated to list `ANTI-PATTERNS.md` alongside `CHANGELOG.md`.

### Changed
- **4 phase supervisors trimmed via the supervisor-extraction recipe.** All 4 medium supervisors (>27k chars) now under 16k:
  - `baseline-testing-supervisor`: 32 622 → **14 789 chars (−55%)**, 5 reference docs in `claude-catalog/docs/baseline-testing/` (output-layout, policies, phase-plan, recap-templates, dispatch-prompt-template)
  - `tobe-testing-supervisor`: 32 860 → **15 485 chars (−53%)**, 4 reference docs in `claude-catalog/docs/tobe-testing/` (output-layout, policies, phase-plan, dispatch-prompt-template)
  - `technical-analysis-supervisor`: 30 087 → **14 060 chars (−53%)**, 4 reference docs in `claude-catalog/docs/technical-analysis/` (output-layout, dispatch-mode, phase-plan, dispatch-prompt-template)
  - `functional-analysis-supervisor`: 29 855 → **12 968 chars (−57%)**, 3 reference docs in `claude-catalog/docs/functional-analysis/` (output-layout, phase-plan, dispatch-prompt-template)

  Each supervisor body now keeps only decision logic (escalation triggers, decision rules, drift check / preservation rules, manifest update, hard constraints) plus a `## Reference docs` anchor table that lists every extracted file with one line on when to read it. Phase narrative, mode descriptions, prompt boilerplate, recap templates, and output-layout schemas are read on demand. Validates the supervisor-extraction recipe across the whole Phase 1–5 pipeline.

  Bodies still over the 10 000-char rubric ceiling but down by half — further trimming would require extracting decision logic, which the recipe explicitly forbids.

- **`refactoring-tobe-supervisor.md` body trimmed from 38 795 → 16 890 chars (−56%) via the supervisor-extraction recipe.** Validates the recipe end-to-end on the largest non-deferred supervisor. Phase narrative, mode descriptions, prompt boilerplate, and recap schema were extracted into 5 reference docs under `claude-catalog/docs/refactoring-tobe/`; the supervisor body keeps only decision logic (escalation triggers, decision rules, inverse drift check, manifest update, hard constraints) plus a `## Reference docs` anchor table that lists every extracted file with one line on when to read it. Body still over the 10 000-char rubric ceiling but down by half — further trimming would require extracting decision logic, which the recipe explicitly forbids.

### Added
- **`claude-catalog/docs/refactoring-tobe/`** — 5 reference docs extracted from `refactoring-tobe-supervisor.md`:
  - `output-layout.md` (4.4 KB) — full output directory tree + frontmatter contract for every artefact + Java/TS header-comment contract
  - `iteration-and-scope-modes.md` (3.7 KB) — Q1 iteration model (A/B), Q2 code-generation scope (full / scaffold-todo / structural), Q3 verification policy, Q4 code-review policy
  - `phase-plan.md` (10.2 KB) — Phase 0 bootstrap dialog + Wave 1–6 dispatch templates + Export wave, with HITL checkpoint prompts and per-wave escalation conditions
  - `dispatch-prompt-template.md` (4.3 KB) — sub-agent prompt boilerplate (paths, modes, file-writing rules, frontmatter requirements)
  - `final-recap-template.md` (2.4 KB) — closing-report schema with all timing, traceability, and quality fields
- **`claude-catalog/docs/supervisor-extraction-template.md`** — concrete recipe + worked example for extracting per-phase / per-wave content out of a large supervisor agent body into reference docs. Documents when to extract (body >10k chars, content is reference material not decision logic), the target layout (`claude-catalog/docs/<topic>/`), the `## Reference docs` anchor section pattern in the supervisor body, the doc skeleton, and a fully worked Phase 4 W1 example. Referenced from `CLAUDE.md` so the next contributor extracting a supervisor has a copy-adapt starting point. Closes the registry-auditor's CLAUDE.md "Actionability 14/15" gap.

### Changed
- **Last 9 second-person drift sites in skill bodies rewritten to imperative voice.** Closes the auditor's iter-4 ≤2 drift target. Two patterns:
  - **The `You do not X — you provide Y` Role-boundary idiom** (4 skills: `rest-api-standards`, `java-spring-standards`, `accenture-branding`, `testing-standards`) rewritten as `Does not X — provides Y`. This is a recurring cross-skill convention for the "knowledge-provider, not a do-er" boundary.
  - **4 single-line targeted fixes**: `spring-architecture` service-interface rule (`when you have multiple implementations` → `when multiple implementations exist`); `angular-expert` "When the exact equivalent is unknown" rule; `functional-reconstruction` "the functional flows being documented"; `uml-diagram-generator` "Inputs required" + "confirm the prerequisites".
  - **`browser-automation` Role-boundary** rewritten in the same `Does not… — executes…` form.
  - Residual second-person drift in skill bodies is now bound to (a) the canonical `## Role\n\nYou are <noun>` opener (registry idiom, not addressed per-file), (b) the `## What you always do` / `## What you never do` headings (registry idiom), and (c) code comments inside fenced blocks.
- **CLAUDE.md** — the agent-rubric convention now points at `claude-catalog/docs/supervisor-extraction-template.md` for the body-length extraction recipe.

### Changed (earlier in [Unreleased])
- **All 47 pipeline-worker `## When to invoke` sections rewritten with bespoke content.** The iter-3 bulk-templated insertions for the 47 pipeline workers (in `baseline-testing/`, `functional-analysis/`, `indexing/`, `refactoring-tobe/`, `technical-analysis/`, `tobe-testing/`) carried mechanical-template defects flagged by `registry-auditor`: verbatim repetition between description and bullet 1, self-contradictions ("Standalone use" framing on agents that are explicitly not standalone), broken English from substitution (`produce extract actors…`), duplicated stop-words, and a 1782-char wall-of-text bullet on `codebase-mapper`. This sweep replaces the auto-generated content with hand-authored 2-bullet scenarios per agent, structured along the auditor's recommended archetypes (analyst, mapper, writer, runner, challenger, synthesizer, architect, scaffolder, designer, comparator, translator, builder). The 20 standalone-agent bespoke sections written in iter-2 are left intact (they were already textbook rubric matches). The auto-generated form was matched precisely via the template signature `**Phase X dispatch.** Invoked by` so the rewrite is non-destructive.
- **`Typical triggers include …` middle clause backfilled in 75 agent descriptions.** Per Anthropic agent-development rubric §6, the description shape is `Use this agent when [conditions]. Typical triggers include [scenario 1], [scenario 2], and [scenario 3]. See "When to invoke" in the agent body for worked scenarios.` — iter-3 closed the opener and the pointer; this iter closes the middle clause. Trigger labels are extracted from the bold titles of the agent's `## When to invoke` bullets, with acronym preservation (W3, N+1, UC, FE, PR remain capitalised). 1 agent (`refactoring-supervisor`) skipped — deferred. 1 agent already had the clause.
- **9 imperative-voice fixes across skill bodies.** `backend-orchestrator` DTO/Entity decision-tree headings (`You are inside…`, `You are leaving…`) rewritten as imperative state labels; `spring-data-jpa` projection rule de-drifted; `frontend-orchestrator` migration/refactoring artefacts; `refactoring-expert` cosmetic-rule and dependency-graph notes; `unicredit-design-system` WeAreDesign access clause. The remaining `## Role\n\nYou are <noun>` openers are deliberate registry convention — flagged once at corpus level, not addressed per file.

### Added
- **`claude-catalog/scripts/rewrite_pipeline_when_to_invoke.py`** — one-off migration script with the 47 hand-authored bespoke `## When to invoke` blocks. Idempotent; matches the auto-generated form via template signature so re-running is a no-op for files already bespoke.
- **`claude-catalog/scripts/insert_typical_triggers.py`** — one-off script that backfilled the `Typical triggers include …` clause in 75 descriptions by extracting bullet titles from each agent's `## When to invoke` section.

### Changed (earlier in [Unreleased])
- **All 76 agent description openers rewritten to the Anthropic rubric format.** `Use to <verb>` (47 agents) → `Use this agent to <verb>`; `Use when <conditions>` (29 agents) → `Use this agent when <conditions>`. Every description (except the deferred `refactoring-supervisor`) also gained the rubric pointer `See "When to invoke" in the agent body for worked scenarios.` at the end. As a side effect the script normalised multi-line `description: >` block scalars into single-line `description: "..."` form for consistency. `validate_catalog.py` now accepts both `Use this agent when/for/to` (Anthropic rubric) and the legacy `Use when/for/to` prefixes; the new form is preferred.
- **`new-capability.sh` scaffold templates aligned to Anthropic rubrics.** Both the agent and the skill templates now ship with the rubric-compliant frontmatter prefix (skills: `This skill should be used when…` + trigger phrases + `Do not use…` clause; agents: `Use when…` + `Typical triggers include…` + the `See "When to invoke" in the agent body…` pointer). The agent template now also includes a `## When to invoke` skeleton section — every new agent is rubric-compliant by default, eliminating the regression risk.
- **Color frontmatter normalised.** All 9 agent/skill files using `purple` or `orange` were rewritten to spec colors (`magenta` / `yellow`). `validate_catalog.py` `VALID_COLORS` tightened to the Anthropic spec (`red`, `blue`, `green`, `yellow`, `magenta`, `cyan`) — `purple`, `orange`, `pink` are no longer accepted. Affected: `presentation-creator`, `document-creator`, `analysis/technical-analyst`, `orchestrator`, `refactoring-supervisor`, `indexing-supervisor`, `developer-java`, `branding/accenture-branding`, `backend/java-spring-standards`.
- **5 skill bodies de-drifted.** Removed the residual second-person prose flagged by the registry-auditor: `backend-orchestrator` (3 hits in the analysis-artefacts section), `css-expert` (specificity rule), `tech-analyst` (when-to-use bullet list). Voice now consistently imperative inside content; the standard `## What you always do` / `## What you never do` headings remain unchanged (registry idiom, not body voice).
- **CLAUDE.md polish.** "Capabilities available in this project" refreshed (was stuck on 4 capability listing; now reflects 76 agents + 41 skills with `registry-auditor`/`code-reviewer`/`wiki-writer` named explicitly). New "Conventions" entries codify: (a) the Anthropic skill-description rubric (prefix + trigger phrases + scope-out), (b) the agent `## When to invoke` requirement, (c) the spec color palette.
- **All 41 skill descriptions rewritten to the Anthropic skill-development rubric.** The first audit run with `registry-auditor` flagged that 100% of skill descriptions started with the anti-pattern `Use to load…` / `Use when…` / `Use for…`. The bulk sweep replaced each prefix with `This skill should be used when…` (or the rubric-endorsed pushy variant `ALWAYS use this skill when…` for the four orchestrators where Claude was undertriggering). Every description now also carries 2-3 verbatim trigger phrases (concrete utterances a user would actually type) and an explicit `Do not use…` scope-out clause to disambiguate sibling skills. Bulk rewrite executed via `claude-catalog/scripts/rewrite_skill_descriptions.py`. No behavioural changes — only the description field of each SKILL.md.
- **`validate_catalog.py` aligned to the Anthropic rubrics.** Skill files are now validated against the skill-development rubric: descriptions must start with `This skill should be used when…` (or `ALWAYS use this skill when…`), must contain verbatim trigger phrases (heuristic: at least one quoted utterance), and must contain a scope-out clause (`Do not…` / `does not` / `not for`). Agent files are now validated against the agent-development rubric: bodies should contain a `## When to invoke` section and should not exceed the 10 000-char ceiling — both as warnings, not errors, to allow gradual rollout. Existing agent prefix rule (`Use when` / `Use for` / `Use to`) is preserved.
- **`orchestrator@1.0.0` carries an inline `model_justification`.** The repo CLAUDE.md mandates that every `model: opus` agent (except the meta-orchestrator) carries a justification of at least 40 chars. The justification was added inline to make the rationale travel with the file. No version bump — the change is a pure metadata addition with no behavioural impact.

### Added
- **`## When to invoke` skeleton section added to the remaining 67 agents** (75/76 total now carry the section). Pipeline workers (47 files in 6 topics) received topic-aware templates with `output_hint` extracted automatically from each agent's description; standalone agents (20 files in `analysis/`, `api/`, `architecture/`, `developers/`, `documentation/`, `quality/`) received bespoke per-name content. `orchestration/refactoring-supervisor.md` deliberately skipped — deferred to its v3.0.0 restructure. Inserted via `claude-catalog/scripts/insert_when_to_invoke_bulk.py` (one-off migration script kept in the repo for traceability; idempotent).
- **`color:` frontmatter backfilled on the 39 agents that omitted it.** Each missing agent inherited the colour already adopted by its topic's supervisor (baseline-testing → green, functional-analysis → cyan, indexing → magenta, refactoring-tobe → red, technical-analysis → yellow). Closes the rubric requirement that `color` be one of the six spec values; with the iter-2 normalisation already in place, every agent in the catalog now has a valid spec colour. Inserted via `claude-catalog/scripts/backfill_color.py`.
- **`claude-catalog/scripts/insert_when_to_invoke_bulk.py`** — one-off script that produced the bulk When-to-invoke insertion above.
- **`claude-catalog/scripts/backfill_color.py`** — one-off script that produced the color backfill above.
- **`## When to invoke` section added to the 7 top-level supervisor agents** (`orchestrator`, `indexing-supervisor`, `functional-analysis-supervisor`, `technical-analysis-supervisor`, `baseline-testing-supervisor`, `refactoring-tobe-supervisor`, `tobe-testing-supervisor`). Each section lists 2–4 worked dispatch scenarios as prose bullets plus a `Do NOT use this agent for:` line, per the Anthropic agent-development rubric. `refactoring-supervisor` deliberately skipped — its body is being restructured for v3.0.0 and the section will land with that PR. Inserted via `claude-catalog/scripts/add_when_to_invoke.py` (one-off migration script kept in the repo for traceability).
- **`claude-catalog/scripts/add_when_to_invoke.py`** — one-off migration script that added the `## When to invoke` section to the 7 supervisors above. Idempotent; safe to re-run.
- **`claude-catalog/scripts/rewrite_skill_descriptions.py`** — one-off migration script used to apply the bulk skill-description sweep above. Idempotent. Kept in the repo for traceability and so the same rewrite can be re-applied if a skill regresses to the old prefix.
- **`registry-auditor@0.1.0` agent (beta)** — `claude-catalog/agents/quality/registry-auditor.md`. New quality agent that audits a Claude Code capability registry against Anthropic's four official rubrics — `agent-development`, `skill-development`, `skill-creator`, `claude-md-improver` (all shipped in `anthropics/claude-plugins-official`). Reads agents/skills/CLAUDE.md, scores them against the rubrics, and produces a single structured Markdown report with: overall grade per area, registry-wide patterns, top 10 files to rewrite, reference templates ("what good looks like"), word-count outliers, and quick-win bulk fixes. Strictly read-only — never modifies catalog or marketplace. Tools: `Read, Grep, Glob, Bash`. Model: `sonnet`. Color: `cyan`. Topic: `quality`. Triggered by phrases like "audit the registry", "valutami il registro secondo le linee guida Anthropic", "check agents/skills against the Anthropic rubric". Resolves the rubric files from `~/.claude/plugins/cache/claude-plugins-official/` when present, falls back to embedded criteria otherwise.
- **`uml-diagram-generator@1.0.0` skill** — `claude-catalog/skills/documentation/uml-diagram-generator.md`. New skill that routes UML diagram generation (class, sequence, component, activity, state, use-case, ER) to the `uml` MCP server (`antoinebou12/uml-mcp`, stdio via `uvx`). Auto-selects diagram type by intent (structure → class, interaction → sequence, architecture → component, behaviour → activity, data-model → er). Saves rendered SVG/PNG and PlantUML source side-by-side under `docs/diagrams/`. Used by `documentation-writer` whenever a diagram is needed. Forbids inline PlantUML/Mermaid in the surrounding `.md` — the artefact must be rendered. Reconstructed from `feature/UML-mcp-server` branch in v3.0 layout (the original branch predated the marketplace reorganization).
- **`browser-automation@1.0.0` skill** — `claude-catalog/skills/testing/browser-automation.md`. New skill that delegates all browser interactions (navigate, screenshot, click, fill, type, tabs, JS evaluation, E2E execution) to the `browser` MCP server (`@playwright/mcp`, stdio via `npx`). Documents the seven tool groups (Navigation / Observation / Interaction / Tabs / Scripting / Waiting / Network). Stops and asks the user to register the server if `.mcp.json` is missing the `browser` entry.
- **`claude-catalog/mcp/uml.mcp.json`** — reference MCP server entry for `antoinebou12/uml-mcp` (stdio via `uvx`); includes `_when_to_use`, `diagramSelection` map, and `triggers` array. Merge into project-root `.mcp.json`.
- **`claude-catalog/mcp/browser.mcp.json`** — reference MCP server entry for `@playwright/mcp` (stdio via `npx`); documents the seven tool groups and optional CLI flags (`--browser`, `--headless`, `--viewport-size`, `--isolated`).
- **`.mcp.json` at repo root** — project-level MCP config that registers both `uml` and `browser` servers for anyone working in the registry. Optional `PLANTUML_SERVER` env var for self-hosted PlantUML.

### Changed
- **`documentation-writer` bumped to 0.5.0 — mandatory output-format negotiation + UML skill delegation.** Driven by recurring user friction: previously the agent silently defaulted to Markdown, ignoring requests for LaTeX/PDF/DOCX even when the toolchain was available. New behaviour: a non-skippable Step 0 — Output format negotiation runs before any code reading or drafting. The agent probes the local toolchain (`pandoc`, `pdflatex`, `lualatex`, `xelatex`, `wkhtmltopdf`), builds the available-formats list (`md` always available; `tex`/`html`/`docx` need pandoc; `pdf` needs pandoc + a LaTeX engine OR `wkhtmltopdf` as fallback), surfaces the menu to the user with install hints for missing tools, and waits for an explicit answer (single format, list, `all`, `default` = `md+tex+html+pdf`, or `just md`). Default deny on unavailable formats — never silently degrade. Authors once in Markdown and converts to all agreed formats via pandoc through a documented single-source pipeline. The final deliverable surfaces produced files, line/page counts, and rendered diagrams referenced from `docs/diagrams/`. Bash tool added to dependencies (for the toolchain probe). Adds two skill dependencies: `doc-expert` and `uml-diagram-generator`. Diagrams are rendered artefacts, never inline source — pasting raw PlantUML/Mermaid into a `.md`/`.tex` file is now explicitly forbidden in the writing rules.
- **`doc-expert` bumped to 1.1.0 — format-aware authoring + diagram delegation.** Documentation principles section gains two new bullets: (1) format-aware authoring (use Markdown extensions that round-trip through pandoc — fenced code, tables, math via `$...$`, footnotes, cross-refs; avoid HTML inlines or framework-specific shortcodes that break on conversion); (2) mandatory delegation of diagrams to `uml-diagram-generator` — pasting raw PlantUML or Mermaid into the documentation source is forbidden because it does not render in PDF/DOCX without diagram-aware renderers and breaks the multi-format pipeline.

### Changed
- **`refactoring-supervisor` bumped to 3.0.0 — capability renamed "Application Refactoring" → "Application Replatforming"; rewriting phase fully redesigned as a progressive, incremental, test-driven, continuously validated 7-step loop.** Major version bump because the workflow shape changes: there is no longer a separate Phase 5 (TO-BE Testing & Equivalence Verification) — final validation is now Step 6 of the new Phase 4. Phases 0–3 are unchanged in logic, structure, and outputs (only one descriptive forward-reference inside the Phase 3 entry was updated to point at "Phase 4 Step 2.7 / Step 6.4" instead of "Phase 5 equivalence testing"; the Phase 3 supervisor file `baseline-testing-supervisor.md` is NOT modified). The technical agent ID `refactoring-supervisor` is preserved for backward compatibility — only the human-facing capability name changes (`display_name: Application Replatforming` added to frontmatter); existing dependencies in 13 files (catalog.json, README, wiki, refactoring-tobe-supervisor, etc.) continue to resolve. Coordinated changes:
  - **Phase 4 — Application Replatforming** (the rewriting phase, redesigned). Replaces both the previous big-bang Phase 4 (TO-BE Refactoring with `scaffold-todo` and 6 internal waves) AND the previous separate Phase 5 (TO-BE Testing iterative loop). New structure: 7 sequential steps with hard build+start+test gates between every step. Step 0 Bootstrap (project scaffold + build + startup must succeed), Step 1 Minimal Runnable Skeleton (empty controllers / blank pages / security simplified), Step 2 Incremental Feature Loop (per UC: implement → tests → build → run → validate vs Phase 3 oracle — next feature only after current one passes all 7 sub-steps), Step 3 Mandatory Validation Loop (sub-loop triggered automatically on any failure — root cause + minimal fix + re-validate; blocks forward progress), Step 4 Progressive System Construction (vertical slices, no premature abstraction, app always buildable/runnable/testable), Step 5 Hardening (Spring Security 6 + env config + RFC 7807 + JSON logging + CSP — re-validated after each change), Step 6 Final Validation (full test suite + business-flow validation vs Phase 3 oracle + TODO sweep + deliverable `01-replatforming-report.md` with PO sign-off, blocked while critical/high failures or pending TODOs remain).
  - **Driver model change**: Phase 4 is no longer dispatched as a single Agent call to a black-box sub-supervisor. The Workflow Supervisor drives the 7-step loop directly using fine-grained sub-agents (`developer-java-spring`, `developer-frontend`, `test-writer`, `debugger`, `code-reviewer`, `api-designer`, `software-architect`) because the per-step / per-feature gates require workflow-level observation. The legacy `refactoring-tobe-supervisor` and `tobe-testing-supervisor` agent files remain on disk for backward compatibility but are NOT in the canonical Phase 4 path.
  - **Workflow manifest schema**: the old separate `phase 4` (with `code_scope`, `todo_count_*`, `todo_budget_status`) and `phase 5` (with `iterations[]`, `iteration_count`, `current_pass_rate_percent`, `trend`, `po_signoff`) entries are replaced by a single new `phase 4` entry with `current_step` (0–6), `steps[]` (one entry per step with `gate` evidence + `feature_loop_progress` for Step 2 + `hardening_concerns_done` for Step 5 + `po_signoff` for Step 6), and `validation_loop_total_triggers` (cumulative Step 3 sub-loop count).
  - **Per-step recap (replaces old E.4 TODO budget + E.5 iteration recap)**: new Step E.4 specifies four recap shapes — gate-step recap (Steps 0/1/5/6), per-feature recap (Step 2.7 each feature), Step 3 sub-loop convergence recap, and end-of-Phase-4 recap (Step 6 + PO sign-off). Each recap surfaces hard-gate evidence (build green / app starts / tests pass / behavior validated) and asks the user `[next | pause | revise | stop]` (Step 2) or `[yes | revise | stop]` (gate steps).
  - **Decision rules**: 11 new rows added (Phase 4 Step 0/1/2/3/4/5/6 failure handling, sub-loop divergence after 3 attempts, PO sign-off block while critical/high remain, TODO sweep block, refusal to skip-ahead a Phase 4 step). The 7 prior rules tied to Phase 4 TODO budget + Phase 5 iteration loop are removed.
  - **Constraints**: 4 new invariants codified — "the application is always in a working state", "no skipping a failing gate", "Phase 4 ends with PO sign-off OR `partial` state", "there is no separate Phase 5". Constraint allowing the orchestrator to invoke fine-grained sub-agents (vs only phase supervisors) is now explicit and limited to Phase 4.
  - **Activation examples**: trigger phrases extended to "application replatforming" + Italian; the legacy "Run Phase 5 / Validate TO-BE / Run equivalence verification" entries are replaced with a clarification that there is no separate Phase 5 anymore.
- **`refactoring-supervisor` bumped to 2.2.0 — Phase 4 low-TODO directive + Phase 5 iterative loop.** Driven by user feedback that Phase 4 was ending with too many TODOs and Phase 5 ran as a one-shot instead of cycling on test failures. Two coordinated changes:
  - **Phase 4** — default code-scope flipped from `scaffold-todo` to `full`. The Workflow Supervisor now appends a TODO-budget directive to its dispatch prompt: soft target `≤ 1 TODO per 10 use cases`, every TODO must carry `ambiguity_reason` + AS-IS source reference, stylistic skeleton TODOs forbidden. The post-phase recap gains a new **Step E.4 TODO budget audit block** that surfaces total / per-UC TODO counts and the top-10 unfilled branches with their ambiguity reason; if the budget is exceeded the phase is classified as `partial` and `proceed` is refused unless the user explicitly overrides. Workflow manifest schema gains `code_scope`, `todo_count_total`, `todo_count_per_uc`, `todo_budget_status` for Phase 4.
  - **Phase 5** — turned into an iterative loop. Each dispatch is one iteration; the phase supervisor runs ONE pipeline pass and returns. The Workflow Supervisor then surfaces a new **Step E.5 iteration block** with backend / frontend / E2E / equivalence / contract / security pass-fail counts plus an aggregate pass-rate %, severity breakdown, cross-iteration trend (improving / flat / regressing), top-10 failing tests, and a recommendation. The user chooses `[iterate | accept | stop]`: `iterate` re-dispatches with `Resume mode: iterate, Iteration scope: failures-only`; `accept` is BLOCKED while critical or high failures remain; the loop closes at 100% pass-rate or explicit user accept. Each iteration is recorded in `docs/analysis/05-tobe-tests/_meta/iterations.json` and in the workflow manifest's `phase 5` entry (`iterations[]`, `iteration_count`, `current_pass_rate_percent`, `trend`). The Phase 5 schematic gains an explicit ITERATION LOOP block at the top.
- **Flyway dropped from every TO-BE generator. Liquibase is the only supported migration tool.** Across the registry, agents that **produce** schema migrations (and the skills that inform them) now generate Liquibase YAML changelogs only. Flyway is forbidden in TO-BE outputs even when the AS-IS legacy project uses it — when migrating from a Flyway codebase, the agent runs `liquibase generateChangeLog` against a copy of the existing DB (or rebuilds from the AS-IS schema dump) and retires the Flyway scripts. Analyzer agents that **describe** AS-IS systems (`data-access-analyst`, `integration-test-writer`) still recognise Flyway as a possible legacy pattern, with explicit notes that the AS-IS toolchain is replicated only for the baseline; Phase 4 always rebuilds with Liquibase. Affects:
  - `data-mapper` bumped to **0.2.0** — frontmatter description rewritten; Section 6 "Flyway migrations" rewritten as "Liquibase changelogs" with full YAML examples (master `db.changelog-master.yaml` aggregator, `<NN>__baseline_schema.yaml` with `createTable`/`addUniqueConstraint`/`createIndex`/`rollback` blocks, idempotent author + id conventions, `context: local` for environment-gated changesets); output paths switched from `db/migration/V<NN>__*.sql` to `db/changelog/<NN>__*.yaml`; constraints and stop-condition language updated; Constraints section adds the new ground rule "Flyway is forbidden, even when AS-IS uses it".
  - `backend-scaffolder` bumped to **0.2.0** — Maven dependency `org.flywaydb:flyway-core` + `flyway-database-postgresql` replaced with `org.liquibase:liquibase-core` + `com.h2database:h2`; `application.yml` `spring.flyway:` block replaced with `spring.liquibase: { enabled: true, change-log: classpath:db/changelog/db.changelog-master.yaml }`.
  - `decomposition-architect` bumped to **0.2.0** — ADR-002 (target stack) now mandates Liquibase YAML changelogs; the technology table line "Migrations | Flyway | 10" replaced with "Migrations | Liquibase | 4.x | YAML changelogs, immutable changesets, contexts".
  - `logic-translator` bumped to **0.2.0** — "you never write to" list updated: `db/migration/` (Flyway) → `db/changelog/` (Liquibase).
  - `refactoring-tobe-supervisor` bumped to **0.3.0** — pipeline diagram, output tree, data-mapper hand-off description, and reporting block all switched from Flyway to Liquibase YAML changelogs.
  - `refactoring-supervisor` bumped to **2.1.0** — workflow diagram updated (Wave 3 backend track step 2 produces Liquibase YAML changelogs).
  - `developer-java` bumped to **2.2.0** — postgresql-expert reference line and "What you never do" rule strengthened: introducing Flyway in any project (greenfield, migration target, or legacy) is forbidden; the TO-BE output is always Liquibase YAML changelogs.
  - `developer-kotlin` bumped to **0.2.0** — Spring/Ktor scaffold structure replaces `db/migration/ ─ Flyway` with `db/changelog/ ─ Liquibase YAML changelogs`.
  - `data-access-analyst` bumped to **0.2.0** — schema-migrations detection list extended (now includes Liquibase, Django migrations, Rails migrations) with an explicit note that detection is informational and Phase 4 always rebuilds with Liquibase.
  - `integration-test-writer` bumped to **0.2.0** — same explicit detection-only clarification on the schema-setup line.
  - `postgresql-expert` bumped to **1.2.0** — frontmatter description and Reference Stack hardened: Liquibase is now described as "the only supported migration tool", not "preferred over Flyway"; the loophole "Flyway acceptable only when the existing project already uses it — never introduce Flyway in a greenfield or migration target" has been removed and replaced with the migration recipe (`liquibase generateChangeLog` against the existing DB).
  - `java-spring-standards` bumped to **1.2.0** — "Schema migration tool: Liquibase" line strengthened: Liquibase is "the only supported migration tool. Flyway is forbidden."
  - `backend-orchestrator` bumped to **1.2.0** — capability table, decision matrix, and output strategy all switched from "Flyway migration" to "Liquibase migration"/"Liquibase YAML changelog".
  - **Templates / examples / evals**: `architecture-decision-record.md` ADR example, `developer-java-example.md`, `developer-java-eval.md` switched to Liquibase changelogs. Wiki (`Architecture.md`, `Capability-catalog.md`) and root `README.md` data-mapper blurb updated.
  - Historical CHANGELOG entries that mention Flyway as a past state (e.g. "switched from Flyway to Liquibase" on the 2026-04-29 release) are intentionally **left as-is**: they are factual statements about completed transitions, not current policy.

### Changed
- **Marketplace + catalog reorganized into thematic subfolders.** Both `claude-marketplace/` and `claude-catalog/` now group agents and skills by topic. The marketplace, previously flat (60+ files in `beta/`, 38 in `skills/`), is now navigable: every capability lives at `<tier>/<topic>/<name>.md`. Skills mirror the catalog grouping exactly, including framework subfolders for the frontend stack (`skills/frontend/angular/`, `react/`, `qwik/`, `vue/`, `vanilla/`).
  - **Catalog moves**: 13 root-level agents grouped under `agents/{orchestration,architecture,analysis,api,quality,documentation}/`; root-level skill `accenture-branding` moved to `skills/branding/`.
  - **Marketplace moves**: every published `.md` file relocated to `<tier>/<topic>/<name>.md` (mirrors the catalog). 114 entries in `catalog.json` had their `file` field rewritten to the new path.
  - **Validators**: `validate_marketplace.py` accepts both flat and nested paths (`<tier>/<name>.md` or `<tier>/<topic>/<name>.md`, plus deeper nesting under `skills/`). Orphan-file scan switched from `glob` to `rglob` to descend into topic subfolders.
  - **`publish.sh`**: gains `--topic <topic>` flag. Topic auto-resolved in this order — `--topic` flag → existing `catalog.json` entry → catalog source path (`claude-catalog/agents/<topic>/<name>.md`). The script now also removes any stale copies of the same capability under the same tier so re-grouping never leaves orphans behind.
  - **`setup-capabilities.sh`**: now reads the `file` field directly from `catalog.json` instead of computing the path from `<tier>/<name>.md`. The `file` field is the single source of truth.
  - **CLAUDE.md** (project root): the "Marketplace stays FLAT" rule has been removed. New "Marketplace topics" section enumerates the topic vocabulary in use and the rule of thumb for spawning a new topic folder (third sibling). Publish flow diagram updated.
  - **Docs**: `claude-marketplace/README.md`, `claude-marketplace/docs/how-to-consume.md`, `claude-catalog/release-process.md`, `claude-catalog/docs/quick-start.md`, `wiki/Contributing.md`, `wiki/What-is-Claude-Registry.md` updated with the new path conventions.

  No behaviour change for capability consumers: every agent/skill ID is identical; only the on-disk path changed. `setup-capabilities.sh` continues to install agents flat under `~/.claude/agents/` exactly as before — Claude Code does not care where the source lived in the registry.

### Changed
- **`developer-frontend` bumped to 0.4.0 — Angular 4-file family promoted to non-negotiable invariant.** The triplet+spec rule (`.component.ts` + `.component.html` + `.component.scss` + `.component.spec.ts` per component, `templateUrl`/`styleUrls`, no inline `template:` / `styles:`) lived only in the `angular-expert` skill body and was being lost when the skill content competed for attention with the higher-salience rules surfaced in the agent's invariants list. Now: (1) the rule is the first bullet of "Angular — invariants (non-negotiable)" in `developer-frontend.md`, ahead of OnPush, lazy loading, and the rest; (2) "What you always do" #6 is explicit that an Angular component delivery is the full 4-file family; (3) the "Output format" section gains a per-framework file-expectations table so the agent knows up-front which files it owes the user; (4) the quality self-check #8 explicitly verifies the 4 files are present and that no inline `template:` / `styles:` literals leaked through. Allowed exception (≤ 5 markup lines, single binding, no logic) preserved for trivial render-prop wrappers, with explicit "when in doubt, externalise" guidance. No new dependencies, no behavioural change for non-Angular stacks.

### Added
- **`unicredit-design-system@1.0.0` skill** — `claude-catalog/skills/frontend/unicredit-design-system.md`. New client-specific design-system skill that captures UniCredit's public brand identity (logo rules, primary palette `#E30613` UniCredit Red + neutrals + functional states, typography stack with `Dax`/`FS Joey`/`Inter` fallbacks for the gated custom face), the Bricks design-system component inventory (8 categories, ~70 components reconstructed from Tangity's public case studies), an 8 px spacing grid + radius + elevation scale, ready-to-paste `--uc-*` CSS custom-properties block, and accessibility targets aligned with the public-website redesign (EN 301 549 v3.2.1 / WCAG 2.1 AA — 4.5:1 contrast, 44 px minimum target, mandatory focus ring, `prefers-reduced-motion` support, contrast caveat for UniCredit Red on white). Tone of voice and iconography rules included. Sources: UniCredit corporate site, the public 2012 brand book PDF, BrandingStyleGuides, DesignYourWay/1000logos, and three Tangity case studies (public website, Bricks design ecosystem, mobile banking app, accessibility evolution). The authoritative source — the gated `WeAreDesign` zeroheight portal — is referenced explicitly so reviewers can override any reconstructed value against the master tokens.
- **`developer-frontend@0.3.0` — client-specific design-system detection.** New `Step 3.1 — Client-specific design system (mandatory check)` section. The agent now scans the prompt, `package.json`, `pom.xml`, repo name, Git remote, top-level README, and existing CSS for UniCredit signals (UC, WeAreDesign, Bricks, HVB, ZaBa, Bulbank, `--uc-*` tokens, …) and loads `unicredit-design-system` on top of the generic `design-expert` / `css-expert` skills when the deliverable is for the UniCredit client. Behaviour: load the client skill **in addition to** (not instead of) the generic design skills, prefer client tokens, and ask once if signals are ambiguous. Wired through `catalog.json`: `unicredit-design-system` added as dependency of `developer-frontend`. The pattern is generic — future client design systems plug in by adding a sibling skill and a detection block.

### Changed
- **Validator: silence `model: opus` warning when an inline justification is provided.** `validate_catalog.py` now accepts a `model_justification:` frontmatter field on agents/skills. When present and at least 40 chars long, it suppresses the "model: opus — justify in the PR description" warning. The justification stays with the agent definition (where it is most useful for future contributors) instead of being buried in a PR description that decays after merge. Added `model_justification` to `KNOWN_FRONTMATTER_KEYS`. CLAUDE.md governance section updated to document the convention.
- **Inline `model_justification:` added to all 7 phase supervisors** that run on `model: opus` (`indexing-supervisor`, `functional-analysis-supervisor`, `technical-analysis-supervisor`, `baseline-testing-supervisor`, `refactoring-tobe-supervisor`, `tobe-testing-supervisor`, `refactoring-supervisor`). Each justification names the wave structure, the cross-cutting reasoning required, and what would degrade if the agent were downgraded to Sonnet. The meta-orchestrator (`orchestrator`) does not need a justification — opus is mandatory for it by validator rule.

### Fixed
- `streamlit-analyzer` description now starts with "Use to analyze ..." instead of "Framework-specific analyzer for ..." — satisfies the validator rule that descriptions start with "Use when/for/to" (used by Claude Code's automatic delegation routing).

### Changed
- **Code-generation conventions hardening (six capabilities bumped 2026-04-29)** — driven by recurring defects observed in generated code:
  - `developer-java` bumped to **2.1.0** — new "What you always do" rules: annotation formatting (one per line), mandatory DTO+Mapper layer (no `Map.of`, no entities reaching controllers), persistence defaults (Liquibase + H2 local profile), POM multi-line indentation. New "Migration-mode rules" section: best-guess implementation with explicit `// TODO: [assumption] - verify [what]` over conservative stubs; preserve every table found in source data model.
  - `java-spring-standards` bumped to **1.1.0** — new "Code Formatting (non-negotiable)" section covering annotation formatting (one per line, vertically stacked), POM multi-line indentation, and the prohibition on inline response construction (`Map.of`, anonymous inline classes). Maven Conventions section switched to Liquibase (preferred over Flyway), `local` profile (H2 in-memory + Liquibase + seed data), and added `liquibase-core` + `h2` to approved dependencies.
  - `spring-architecture` bumped to **1.1.0** — Mapper section rewritten as "mandatory layer". Forbidden patterns added: returning `Map.of`/`Map<String,Object>` from controllers, anonymous inline-class assembly, services returning JPA entities to controllers. Six explicit rules of the mapper layer codified.
  - `postgresql-expert` bumped to **1.1.0** — Flyway examples replaced with Liquibase YAML changelogs; `db/changelog/` directory layout added; new "Local-dev profile — H2 in-memory + seed data" section showing `application-local.yml` with H2 PostgreSQL-mode and a `context: local` seed-data changeset; checklist updated for Liquibase checksums and H2 local profile presence.
  - `developer-frontend` bumped to **0.2.0** — new explicit rules: enforce separation of concerns (forbid `HttpClient`/`fetch` inside components), best-guess + explicit TODO over conservative stubs (`// TBD`, `throw new Error('Not implemented')` forbidden).
  - `angular-expert` bumped to **1.1.0** — modernised to Angular 18+ (standalone, signals, `inject()`, `input()`/`output()` functions, `@if`/`@for` control flow, `readonly` on Angular-managed properties). Smart/Dumb pattern section rewritten as "strict — non-negotiable" with worked examples (now using `templateUrl` + `styleUrls`, no inline templates). New "External templates and styles (mandatory)" subsection: every component is a `.ts`/`.html`/`.scss` triplet, inline `template:`/`styles:` forbidden except for trivial micro-components. New "Service ownership of HTTP and business logic (strict)" subsection. New "Modern Angular conventions" section pulling 30+ rules from https://angular.dev/style-guide. New "TODOs are not optional" section forbidding conservative stubs.

### Fixed
- **Mermaid shell-injection hardening across all phase pipelines (incident 2026-04-28)** — Phase 2 `state-runtime-analyst` produced 48 accidental files in the repo root by passing Mermaid content through `Bash` heredocs/redirects; one of them captured the output of an unrelated `store` command found on `$PATH`. Root cause: Mermaid syntax (`A[label]`, `B{cond?}`, `A --> B`) and code blocks contain shell metacharacters that Git Bash / MSYS2 on Windows interprets as redirection, glob expansion, or word splitting — even inside fragile quoting. Fix: added a non-negotiable **File-writing rule** to all Mermaid-producing sub-agents and to every phase supervisor's dispatch prompt template, forbidding `Bash` heredocs / echo redirects / `tee` / `printf > file` for any content output and mandating `Write` (or `Edit` for in-place changes) instead. Allowed Bash usage is restricted to read-only inspection and running existing scripts. Affects:
  - `state-runtime-analyst` bumped to **0.1.1** (offender — direct fix)
  - `data-access-analyst` bumped to **0.1.1**
  - `integration-analyst` bumped to **0.1.1**
  - `technical-analysis-supervisor` bumped to **0.2.1** — rule injected into the sub-agent dispatch prompt template (propagates to all 8 W1 workers + W2 + W3 at runtime)
  - `functional-analysis-supervisor` bumped to **0.3.1** — same dispatch-template injection
  - `indexing-supervisor` — same dispatch-template injection (subsequently superseded by PR-02 0.3.0)
  - `refactoring-tobe-supervisor` bumped to **0.2.1** — same dispatch-template injection (covers Phase 4 codegen too — Mermaid in roadmap, ADRs, decomposition diagrams)
  - `baseline-testing-supervisor` bumped to **0.2.1** — same dispatch-template injection (covers Python test code generation, also vulnerable to heredoc misquoting)
  - `ui-surface-analyst` bumped to **0.1.1** (Phase 1 Mermaid producer — navigation graphs)
  - `user-flow-analyst` bumped to **0.1.1** (Phase 1 Mermaid producer — sequence diagrams)
  - `decomposition-architect` bumped to **0.1.1** (Phase 4 Mermaid producer — context map)
  - `migration-roadmap-builder` bumped to **0.1.1** (Phase 4 Mermaid producer — Gantt + topology diagrams)
  - `business-logic-analyst` — Mermaid producer for state-machine diagrams (subsequently superseded by PR-02 0.2.0)
  - `streamlit-analyzer` bumped to **0.1.1** (Phase 0 Mermaid producer — navigation graphs)

### Changed
- **PR-02 — Phase 0 indexing pipeline is now language-agnostic** (per the design doc landed in PR-01). The supervisor and seven sub-agents shed all hardcoded Python assumptions; the canonical AS-IS stack manifest is now `02-structure/stack.json` (produced by `codebase-mapper`) and is consumed by every downstream phase. Framework-specific analyzers (today only `streamlit-analyzer`) are gated on `stack.frameworks` — they run only when their framework is detected. Polyglot repos are first-class. Affects:
  - `indexing-supervisor` bumped to **0.3.0** — frontmatter description rewritten to drop "Python codebase"; Phase 0 bootstrap extended with generic stack pre-detection (full detection happens in Phase 1 via `codebase-mapper`); Phase 1 dispatch reads `stack.json` and cross-checks framework-specific analyzers; default skip list now language-aware (Python `__pycache__`/`.venv`; JVM `.gradle`/`target`; Rust `target`; Go `vendor`; .NET `bin`/`obj`; Ruby `vendor/bundle`; PHP `vendor`; TS/JS `coverage`/`.next`/`.nuxt`); decision rules generalized ("framework X not detected → skip its analyzer entirely"); dispatch prompt template now includes a `Stack info` block from `stack.json`; escalation trigger generalized from "Python LOC" to "any-language LOC".
  - `codebase-mapper` bumped to **0.2.0** — completely rewritten to be language-agnostic. Detects all major languages (Python, Java, Kotlin, Rust, Go, C#, Ruby, PHP, TypeScript, JavaScript, Swift, Objective-C, Scala) by file extension + content markers + build manifest presence. Emits the new `02-structure/stack.json` (machine-readable, schema documented in `language-agnostic-design.md`) — the single source of truth for the AS-IS stack. Framework detection covers Streamlit/FastAPI/Django/Flask/Spring Boot/Micronaut/Quarkus/Angular/Next.js/Nuxt/Qwik/Vue/Axum/Actix-web/Gin/Chi/Laravel/Symfony/Rails/Sinatra/ASP.NET Core. Test framework detection (pytest, JUnit 5, TestNG, xUnit, NUnit, MSTest, RSpec, Minitest, PHPUnit, Pest, Jest, Vitest, Playwright, Cypress). Polyglot support — emits all detected languages in `languages[]`, primary chosen by LOC.
  - `dependency-analyzer` bumped to **0.2.0** — completely rewritten to be language-agnostic. Manifest readers per language (Maven/Gradle, Cargo, Go modules, NuGet, Bundler, Composer, npm/pnpm/yarn, Swift). Import-declaration grep patterns per language. Categorisation (web framework, ORM, HTTP client, testing, dev tooling, observability) updated with the cross-language vocabulary (e.g. SQLAlchemy + JPA + Diesel + EF Core + ActiveRecord + Eloquent + Prisma all listed under "ORM").
  - `module-documenter` bumped to **0.2.0** — completely rewritten to be language-agnostic. Per-language "surface" markers (Python `__init__.py`, JVM `package` declarations, Go capitalized identifiers, Rust `pub` items, C# top-level public types, Ruby modules, PHP namespaces, TS exports). Per-language signature/doc-comment extraction. Side-effect classification heuristics adapted per language (HTTP/DB/I/O markers per stdlib).
  - `business-logic-analyst` bumped to **0.2.0** — frontmatter generalized; validation-rule patterns now organised in a per-language table (Pydantic for Python; Bean Validation `@Valid`/`@NotNull` for JVM; `validator` crate for Rust; DataAnnotations + FluentValidation for C#; Rails `validates` for Ruby; FormRequest / Symfony Validator for PHP; `class-validator`/zod/yup for TS); domain-concept extraction extended with per-language type-definition keywords (data class, record, sealed class, enum class, value class, struct, trait, etc.). Magic-number / state-machine / workflow heuristics remain universal.
  - `data-flow-analyst` bumped to **0.2.0** — completely rewritten to be language-agnostic. DB access patterns table (SQLAlchemy/JPA/jOOQ/Exposed/sqlx/Diesel/sea-orm/EF Core/Dapper/ActiveRecord/Sequel/Eloquent/Doctrine/Prisma/TypeORM/Drizzle/Mongoose/raw drivers). HTTP client patterns table (requests/httpx/RestTemplate/WebClient/OkHttp/HttpClient.NET/reqwest/Faraday/Guzzle/axios/fetch/ky). File I/O, env-var, and configuration patterns tables per language.
  - `streamlit-analyzer` bumped to **0.1.1** — frontmatter clarified to make the conditional dispatch explicit (gated on `streamlit ∈ stack.frameworks`). The agent itself remains framework-specific by design; this is the canonical pattern for any future framework-specific analyzer (e.g. a hypothetical `rails-analyzer`).

  This is **PR-02** of the language-agnostic migration plan documented in `claude-catalog/docs/language-agnostic-design.md`. Phase 1 (functional analysis) is PR-03; Phase 2-5 follow in PRs 04-07; the top-level supervisor is PR-08.

### Changed
- **BREAKING: `developer-java-spring` renamed to `developer-java` (MAJOR bump 1.0.0 → 2.0.0)** — opens the path to specialising additional Java frameworks (Micronaut, Quarkus, Helidon) without forking the entire agent. The renamed `developer-java@2.0.0` keeps Spring Boot 3 as the default framework (the dominant enterprise case) and the existing skill dependencies (`java-spring-standards`, `spring-expert`, `spring-architecture`, `spring-data-jpa`, `java-expert`); when the user invokes it on a non-Spring Java codebase, the agent operates with explicit framework guidance. Files renamed: `agents/developers/developer-java-spring.md` → `developers/developer-java.md`; `marketplace/stable/developer-java-spring.md` → `stable/developer-java.md`; `evals/developer-java-spring-eval.md` → `evals/developer-java-eval.md`; `examples/developer-java-spring-example.md` → `examples/developer-java-example.md`. **Migration for consumers**: pull the registry, re-run `setup-capabilities.sh`, replace any `Agent(developer-java-spring)` references in your `settings.json` with `Agent(developer-java)`. The old name is deleted (not deprecated) — this is a clean rename with version 2.0.0; the historical CHANGELOG entries below still mention the old name as historical fact. Per governance: a `name` field change is always breaking because Claude uses it for delegation routing. The cross-references in capability tables, naming conventions, governance examples, eval scenarios, settings examples, pitch deck, quick-start, and consumer docs were updated in lockstep.
- **Reorganized: developer agents grouped under `claude-catalog/agents/developers/`** — the 9 `developer-*` agents (`developer-csharp`, `developer-frontend`, `developer-go`, `developer-java`, `developer-kotlin`, `developer-php`, `developer-python`, `developer-ruby`, `developer-rust`) now live in a dedicated subdirectory for catalog hygiene. Marketplace layout is unchanged (stays flat under `claude-marketplace/beta/`); `catalog.json` `file` fields unchanged. Catalog validation scans recursively so this is a pure organizational change. README structure section updated.

### Added
- **Design doc: language-agnostic refactoring pipeline** — `claude-catalog/docs/language-agnostic-design.md`. Describes the target architecture for making `refactoring-supervisor` and all six phase supervisors free of language-specific assumptions. Single source of truth for the AS-IS stack via `codebase-mapper`'s new `stack:` block in `_meta/manifest.json`; canonical dispatch table mapping language → developer agent + skills; TO-BE stack via ADR-002 (decision-driven, not auto-detected); migration plan across 8 follow-up PRs (one per phase). This PR is **PR-01** (organizational + design only — no logic changes); PR-02 to PR-08 implement the refactor phase by phase.

### Added
- **Six new `developer-*` agents (beta)** — production-ready code agents for languages not previously covered. Each is opinionated on idioms, framework defaults, error handling, logging, testing, and dependency management; each carries the post-2026-04-28 **File-writing rule** (mandates `Write`/`Edit`, forbids `Bash` heredoc/redirect for content output). All sonnet, all `Read, Edit, Write, Bash, Grep, Glob`.
  - `developer-go@0.1.0` — Go (net/http, chi, gin, cobra). Standard library first; minimal third-party deps; table-driven tests; `log/slog` + correlation IDs; `context.Context` plumbed through I/O paths; `errors.Is/As` + `%w` wrapping; goroutines paired with shutdown signalling; HTTP server with explicit timeouts; `golangci-lint` baseline (`errcheck`, `govet`, `staticcheck`, `gosimple`, `ineffassign`, `unused`, `gofmt`, `revive`).
  - `developer-rust@0.1.0` — Rust on stable only (no nightly in production). `thiserror` for libraries / `anyhow` for binaries; **never `unwrap()`/`expect()`** in library or service code; `tokio` async with structured concurrency and `CancellationToken` shutdown; `tracing` with JSON formatter; `axum` + `tower` middleware default; `sqlx` compile-time-checked queries; `cargo fmt` + `cargo clippy --all-targets -- -D warnings` mandatory; `cargo audit` + `cargo deny` in CI.
  - `developer-kotlin@0.1.0` — Kotlin for JVM backends. Default Spring Boot 3 with **Kotlin idioms** (constructor-injection primary constructors, `@ConfigurationProperties` data classes, `KotlinLogging`); Ktor as alternative. Coroutines + structured concurrency (no `GlobalScope`); sealed class/interface hierarchies; value classes (`@JvmInline`) for type-safe IDs; `data class` for DTOs and VOs but **never** for JPA entities; **no `!!` operator in production**; `mockk` over Mockito; ktlint + detekt enforced. Depends on `java-spring-standards`, `spring-architecture`, `spring-data-jpa`, `testing-standards`.
  - `developer-csharp@0.1.0` — C#/.NET 8+ for ASP.NET Core Web APIs (controllers + minimal APIs). Nullable reference types + `TreatWarningsAsErrors` enforced at the project level; records for DTOs; primary constructors where they reduce boilerplate; `IOptions<T>` configuration with `ValidateDataAnnotations` + `ValidateOnStart`; `ILogger<T>` with `[LoggerMessage]` source generators; `CancellationToken` plumbed through async chains; **never `.Result`/`.Wait()`/`async void`** outside event handlers; xUnit + FluentAssertions + Testcontainers; NetArchTest assertions enforce layer dependencies. Depends on `rest-api-standards`, `testing-standards`.
  - `developer-ruby@0.1.0` — Ruby on Rails 7+. Service objects (one verb per class, `#call` returning `Result`), form objects, query objects to keep models small (\< 200 LOC); Sidekiq with **idempotent** jobs (pass IDs, never AR objects); strong-migrations gem in CI; `lograge` + `lograge-sql` for structured logs; RSpec + factory_bot + faker; brakeman + bundle audit; RuboCop with `rubocop-rails`/`rubocop-rspec`/`rubocop-performance` plugins; `# frozen_string_literal: true` mandatory; **never `rescue Exception`**; optional Sorbet/RBS for type signatures. Depends on `rest-api-standards`, `testing-standards`.
  - `developer-php@0.1.0` — PHP 8.2+ with `declare(strict_types=1);` mandatory on every file. Default Laravel 10/11 (with explicit Domain/Application/Infrastructure layering — Eloquent in Infrastructure only) or Symfony 6/7 (data mapper Doctrine). Typed properties + `readonly` for VOs; PHP 8.1 enums for closed sets; `final class` by default; **PHPStan level 8** baseline; **never `@` error suppression**; **never `catch (Throwable)` to swallow**; FormRequest / Symfony Validator at the boundary; idempotent queue jobs; RFC 7807 JSON error responses; Pest or PHPUnit 10; Composer 2 with `composer audit` in CI. Depends on `rest-api-standards`, `testing-standards`.
- **`wiki-writer@0.1.0` (beta)** — sonnet, authors GitHub wikis for software projects organized around the **Diataxis framework** (Tutorials, How-to guides, Reference, Explanation). Reads the codebase, README, CHANGELOG, CONTRIBUTING, ADRs, and any `docs/` folder; produces a coherent multi-page wiki under `<repo>/wiki/` ready for PR review (`Home`, `_Sidebar`, `_Footer`, plus per-topic pages). Adapts tone and depth to one of five audience profiles (`end-user`, `contributor`, `operator`, `integrator`, `mixed`). Verifies every code reference, command, file path, and CLI flag against the actual repository state before writing — `> _Needs verification_` markers and a `Stale` block in the final summary surface anything that could not be confirmed. Two non-negotiable safety rails: (1) **Push policy** — never pushes to the wiki remote (`<repo>.wiki.git`) without explicit user authorization in the same session, because the wiki is a public-facing artifact whose accidental push is hard to revert; (2) **File-writing rule** — all output via `Write`/`Edit`, never via `Bash` heredoc / echo redirect / `tee` / `printf > file` (carries the same hardening applied to all phase pipelines after the 2026-04-28 Mermaid shell-injection incident). Each page carries an HTML-comment front matter (`audience`, `diataxis`, `last-verified`, `verified-against` commit SHA) for future stale-content audits. Tools: Read, Grep, Glob, Bash, Write, Edit, WebFetch.
- **TO-BE Testing pipeline (9 new agents, beta) — Phase 5 — workflow now full-cycle (Phases 0–5)** — final go-live gate. Validates the TO-BE codebase against the AS-IS baseline and produces the deliverable equivalence report signed by the Product Owner. Reads `tests/baseline/` (Phase 3 oracle), `docs/analysis/01-functional/` (Phase 1 UCs), `docs/refactoring/api/openapi.yaml` (Phase 4 contract), and `backend/` + `frontend/` (Phase 4 codebase). Authors backend tests (JUnit 5 + Mockito + Testcontainers + Spring Cloud Contract), frontend tests (Jest + Angular Testing Library + Playwright E2E), equivalence harness (TO-BE output vs Phase 3 snapshots), security tests (OWASP Top 10), performance comparison vs Phase 3 benchmarks (p95 ≤ +10% gate). Adaptive execution policy. Failure policy: critical/high regressions escalate; medium/low go to TBUG registry with xfail. AS-IS and TO-BE source code remain read-only.
  - `tobe-testing-supervisor@0.1.0` — opus, single entrypoint, dispatches 8 workers in 5 waves with HITL checkpoint after Wave 1; resume modes (skip/re-run/revise); per-step execution timing. Final go-live gate.
  - `equivalence-test-writer@0.1.0` — sonnet (W1, fan-out per UC), pytest harness driving TO-BE (HTTP or Playwright) and comparing against Phase 3 snapshots; classification: equivalent | accepted-difference | regression
  - `backend-test-writer@0.1.0` — sonnet (W1), JUnit 5 + Mockito unit, Testcontainers integration, Spring Cloud Contract per OpenAPI operationId; > 80% line, > 70% branch coverage targets per BC
  - `frontend-test-writer@0.1.0` — sonnet (W1), Jest + Angular Testing Library component tests + Playwright E2E specs derived from Phase 1 user-flows; equivalence at user-flow level (not pixel)
  - `security-test-writer@0.1.0` — sonnet (W1), OWASP Top 10 (A01-A10) coverage, auth tests, input validation, headers/CORS, optional ZAP baseline scan automation; cross-references Phase 2 SEC-NN findings to prevent regression
  - `performance-comparator@0.1.0` — sonnet (W2), Gatling or k6 load scenarios; p95/p99 deltas vs Phase 3 benchmark; flags > +10% (PO sign-off) and > +25% (escalate); env-caveat aware
  - `tobe-test-runner@0.1.0` — sonnet (W3), executes mvn verify + ng test + playwright + pytest equivalence; captures JaCoCo + Spring Cloud Contract verifier + Playwright traces + k6/Gatling JSON; only worker permitted to add `@Disabled`/`xfail`/`skip` markers; failure policy classifies and routes
  - `equivalence-synthesizer@0.1.0` — sonnet (W4), reads all prior outputs and produces `01-equivalence-report.md` (DELIVERABLE — PO sign-off) with per-UC verdict table, accepted-differences register, quality gate (8 items), sign-off slots; no new findings, only consolidation
  - `tobe-testing-challenger@0.1.0` — sonnet (W5, always ON), 8 adversarial checks: UC coverage gaps, OpenAPI↔TO-BE drift, AS-IS source modifications (forbidden), TO-BE source modifications in Phase 5 (forbidden), mocked-when-shouldn't, equivalence claim integrity, AS-IS-bug-carry-over consistency, PO sign-off completeness, performance gate compliance
  - `refactoring-supervisor` bumped to **2.0.0** (MAJOR milestone) — workflow now covers full AS-IS→TO-BE→validation journey (Phases 0–5); registered Phase 5 in the phase registry; added Phase 5 schematic; updated bootstrap detection table with row for Phase 5 (output root + PO sign-off state); updated workflow manifest schema with phase-5 entry (test_outputs, po_signoff)
- **Explicit skip / re-run / revise prompt at bootstrap for Phases 0, 3, and 4** — extends the same pattern already in place for Phases 1 and 2 to the remaining three phase supervisors. Each one now classifies the on-disk state in three modes (`fresh`, `resume-incomplete`, `complete-eligible`) and asks the user explicitly before doing anything when prior outputs are detected. Affects:
  - `indexing-supervisor` bumped to **0.2.0** — bootstrap detects existing `.indexing-kb/` and prompts skip / re-run / revise; default recommendation `skip`. Inconsistent state (manifest=partial/failed/missing) classified separately with `re-run` recommendation. Manifest tracks a new `resume_mode` field.
  - `baseline-testing-supervisor` bumped to **0.2.0** — bootstrap detects existing `tests/baseline/` + `docs/analysis/03-baseline/`; default recommendation `skip` because the oracle (snapshots + benchmarks) is precious — re-running resets the equivalence reference for Phase 5. Per-artifact overwrite prompts (snapshots, benchmark JSON) only fire when the user chose `re-run` or `resume-incomplete`.
  - `refactoring-tobe-supervisor` bumped to **0.2.0** — bootstrap detects existing `.refactoring-kb/` + `docs/refactoring/` + `backend/` + `frontend/`; default recommendation `skip` because re-running overwrites generated code that may have been hand-edited.
- **`exports-only` resume mode for Phases 1 and 2** — when the analysis is complete but the Accenture-branded PDF/PPTX is missing, the supervisor offers to regenerate only the missing exports without re-running the full analysis pipeline. Affects:
  - `functional-analysis-supervisor` bumped to **0.3.0** — bootstrap classifies the run as `exports-only-eligible` if the manifest reports `complete` and ≥ 1 of the two export files is missing on disk; offers `exports-only / full-rerun / skip` to the user (default = `exports-only`); when chosen, skips W1/W2/W3 entirely and dispatches only `document-creator` / `presentation-creator` for the missing file(s); existing analysis is preserved untouched; manifest tracks a new `resume_mode` field.
  - `technical-analysis-supervisor` bumped to **0.2.0** — same behaviour as Phase 1.
  - `refactoring-supervisor` bumped to **1.2.0** — bootstrap detection table adds a new sub-state `complete-but-exports-missing` for Phases 1 and 2; the per-phase prompt offers a fourth choice `regenerate-exports` (alongside `skip / re-run / revise`) when the sub-state is detected; selecting it dispatches the phase supervisor with `Resume mode: exports-only`. The choice is refused for Phases 0/3/4 (no PDF/PPTX exports there).
- **Phase 1 Export Wave (Accenture-branded PDF + PPTX)** — `functional-analysis-supervisor` bumped to **0.2.0**. After Wave 3 synthesis, the supervisor now dispatches `document-creator` and `presentation-creator` in parallel (always ON) to produce `docs/analysis/01-functional/_exports/01-functional-report.pdf` and `01-functional-deck.pptx`. The PDF is the consolidated functional reference for business stakeholders (system context, actor map, feature catalogue, UI map, full UC set, user flows, sequence diagrams, I/O catalogue, implicit logic, traceability matrix, open-questions register). The PPTX is the executive deck for the steering committee. Existing exports are never silently overwritten — explicit user confirmation in bootstrap. Same export contract as Phase 2.
- **Per-phase resume prompt in `refactoring-supervisor`** — bumped to **1.1.0**. Bootstrap now presents a detection table (one row per phase 0..4 with status / detected metadata / recommendation) and asks the user explicitly per phase whether to **skip / re-run / revise** for every phase that already has outputs. Inconsistent state (manifest reports `partial`/`failed`/`in-progress` or is missing/unreadable while the output root exists) is classified separately and recommended for re-run rather than auto-resumed. Replaces the previous behaviour of silent auto-skip when a phase was complete. Adds `--no-resume-prompt` opt-in to bypass when the user wants a guaranteed fresh run. Phase 1 schematic in the supervisor's pre-phase brief updated to include the new export wave.
- **TO-BE Refactoring pipeline (10 new agents, beta) — Phase 4** — FIRST phase of the workflow with target technologies (Spring Boot 3 + Angular). Reads Phases 0–3 outputs and produces the TO-BE codebase scaffold (backend + frontend), bounded-context decomposition, OpenAPI 3.1 contract, foundational ADRs, hardening configuration, and migration roadmap (strangler fig). Strict dependency chain with three HITL checkpoints (post-decomposition, post-API-contract, post-implementation). Code-generation scope is configurable: `scaffold-todo` (default — full scaffold + data layer + TODO markers for complex business logic with AS-IS source refs), `full` (complete translation), or `structural` (skeleton only). Adaptive verification (mvn compile + ng build best-effort). Inverse drift rule: target tech allowed; AS-IS-only references must be resolved through ADR. AS-IS source code remains read-only throughout.
  - `refactoring-tobe-supervisor@0.1.0` — opus, single entrypoint, dispatches 9 workers in 6 waves with parallel BE+FE tracks in W3 and per-UC fan-out for logic-translator. Three HITL checkpoints. Adaptive verification. Configurable iteration model (one-shot default; per-BC milestone for large repos).
  - `decomposition-architect@0.1.0` — sonnet (W1), bounded-context decomposition (DDD context map), aggregates with invariants, AS-IS↔TO-BE module mapping (every Phase 0 module covered), ADR-001 (modular monolith vs microservices), ADR-002 (Java 21 + Spring Boot 3.x + Angular 17+ + target DB)
  - `api-contract-designer@0.1.0` — sonnet (W2), OpenAPI 3.1 contract (single source of truth), `x-uc-ref` extension on every operation for traceability, Postman TO-BE collection, ADR-003 (auth flow), RFC 7807 ProblemDetail for errors, cursor-based pagination, idempotency-key required on POST writes; spectral validation
  - `backend-scaffolder@0.1.0` — sonnet (W3 BE step 1), Spring Boot 3 Maven scaffold organized per BC (api/application/domain/infrastructure), controllers from OpenAPI operationIds, DTOs, services with `UnsupportedOperationException` stubs and TODO markers, error handler `@ControllerAdvice` with RFC 7807, security config baseline (Spring Security 6 stateless + OAuth2 resource server)
  - `data-mapper@0.1.0` — sonnet (W3 BE step 2), JPA entities (one per aggregate / entity / value object), enums for state machines, value objects via `@Embeddable`, Flyway migrations (V<NN>__*.sql), Spring Data JPA repositories, idempotency-key persistence; greenfield-or-migration schema strategy decided from Phase 2 evidence
  - `logic-translator@0.1.0` — sonnet (W3 BE step 3, fan-out per UC), translates one UC from AS-IS Python to Java service-method bodies; replaces scaffolder's `UnsupportedOperationException` stubs; adds state-transition methods on entities; honors Phase 2 error handling (NEVER reproduces silent failures); cross-references Phase 3 baseline tests as oracle; never modifies AS-IS source code
  - `frontend-scaffolder@0.1.0` — sonnet (W3 FE), Angular 17+ workspace with standalone components, core layer (auth/error/correlation-id interceptors, auth/role guards), shared layer, one lazy-loaded feature module per BC with screens-as-components, OpenAPI typed client (typescript-angular generator at build time), Streamlit translations documented (session_state→signals, st.cache_data→shareReplay, etc.)
  - `hardening-architect@0.1.0` — sonnet (W4), production hardening: structured JSON logging via logstash-logback-encoder + MDC correlation-id, Micrometer + Prometheus metrics, OpenTelemetry tracing, Spring Security 6 baseline (OWASP secure headers, /actuator gating, CORS allowlist), frontend CSP via meta tag, secrets via env (.env.example), ADR-004 (observability) + ADR-005 (security baseline)
  - `migration-roadmap-builder@0.1.0` — sonnet (W5), strangler-fig roadmap with per-BC milestones, cutover topology (reverse proxy / API gateway / DNS), rollback plans + triggers, go-live criteria (equivalence vs Phase 3, p95 ≤ 110% baseline, security sign-off), AS-IS bug carry-over table (deferred from Phase 3), Mermaid Gantt + topology diagrams; stakeholder-facing TL;DR ≤ 1 page
  - `phase4-challenger@0.1.0` — sonnet (W6, always ON), produces the AS-IS↔TO-BE traceability matrix as JSON (UC→endpoint→service→component) + 8 adversarial checks: coverage gaps (orphan UCs, orphan TO-BE files), OpenAPI↔code drift, ADR completeness (Nygard sections), AS-IS bug carry-over consistency, performance hypothesis sanity, security regression, equivalence claims integrity, AS-IS-only leak in TO-BE (inverse drift), AS-IS source modification detection (forbidden — flags as blocking)
- **Baseline Testing pipeline (8 new agents, beta)** — supervisor pattern for **Phase 3 AS-IS Baseline Testing** of a refactoring/migration workflow. Reads `.indexing-kb/`, `docs/analysis/01-functional/` (Phase 1), and `docs/analysis/02-technical/` (Phase 2) and produces the regression baseline suite at `tests/baseline/` (pytest, fixtures, snapshots, benchmarks, optional Postman collection if services are exposed) plus the report at `docs/analysis/03-baseline/`. The baseline serves as the AS-IS oracle for Phase 5 equivalence testing. Strictly AS-IS — never references target technologies. Adaptive execution policy: detects whether the env can run pytest and switches between write+execute and write-only. Failure policy on red tests: critical/high escalate; medium/low get xfail with AS-IS bug record; AS-IS source code is NEVER modified.
  - `baseline-testing-supervisor@0.1.0` — opus, single entrypoint, dispatches 7 sub-agents in 4 waves (W0 fixtures sequential / W1 authoring with per-UC fan-out + integration + benchmark + optional service-collection / W2 sequential execution & oracle capture / W3 challenger always ON). Per-step recap with execution timings. Strict human-in-the-loop with explicit overwrite confirmation for existing oracle artifacts.
  - `fixture-builder@0.1.0` — sonnet (W0), `conftest.py` with global determinism setup (seed=42, time freeze, network mock) + minimal/realistic/edge fixtures + pytest factories
  - `usecase-test-writer@0.1.0` — sonnet (W1, fan-out per UC), one pytest module per UC covering happy path, alternative flows, and edge cases; uses `streamlit.testing.v1.AppTest` where applicable
  - `integration-test-writer@0.1.0` — sonnet (W1), DB / file system / outbound external API tests (mocked via responses/respx); cache-correctness tests (especially user-scoped invalidation)
  - `benchmark-writer@0.1.0` — sonnet (W1), per-UC pytest-benchmark scripts + memory profiling (tracemalloc) + optional throughput probes; produces the AS-IS performance oracle for Phase 5 relative SLA gating
  - `service-collection-builder@0.1.0` — sonnet (W1, conditional — dispatched only if Phase 2 detects exposed services), Postman 2.1 collection per service with happy + edge requests, auth setup, response assertions, environment file (placeholders only — never real secrets)
  - `baseline-runner@0.1.0` — sonnet (W2), executes the suite via pytest (or validates structure-only in write-only mode), captures snapshots, benchmark JSON, coverage JSON; applies the failure policy: critical/high escalate, medium/low get xfail with `BUG-NN` reference; only worker permitted to add `xfail`/`skip` markers; never modifies AS-IS source code
  - `baseline-challenger@0.1.0` — sonnet (W3, always ON), seven adversarial checks: coverage gaps (every UC has a test), AS-IS source modifications (forbidden — flags any), determinism risks (raw network/time/random), oracle integrity (snapshots + benchmark JSON + coverage JSON exist), severity-mismatch in bug dispositions, Streamlit-specific risks (session_state leak, cache not cleared), Postman collection integrity (no real secrets, valid 2.1 schema)
- **Technical Analysis pipeline (11 new agents, beta)** — supervisor pattern for **Phase 2 AS-IS Technical Analysis** of a refactoring/migration workflow. Reads `.indexing-kb/` (Phase 0) and optionally `docs/analysis/01-functional/` (Phase 1) and produces a complete technical understanding at `docs/analysis/02-technical/`, plus an Accenture-branded PDF and PPTX export. Strictly AS-IS — never references target technologies. Stack-aware (Streamlit-aware where applicable). The supervisor adaptively chooses between parallel, batched, and sequential dispatch based on KB size and user flag:
  - `technical-analysis-supervisor@0.1.0` — opus, single entrypoint, dispatches 8 W1 workers in mode-dependent fashion + W2 synthesizer (sequential) + W3 challenger (always ON) + parallel export wave (PDF + PPTX). Decision tree for dispatch mode based on module count and LOC. Strict human-in-the-loop with explicit overwrite confirmation for existing exports.
  - `code-quality-analyst@0.1.0` — sonnet (W1), codebase map, logical-component classification, duplication report, complexity hotspots, monolith smells (Streamlit god-page detection)
  - `state-runtime-analyst@0.1.0` — sonnet (W1), session state inventory, module globals, side effects, state-flow diagram (Mermaid), execution-order analysis (Streamlit reactive-rerun aware)
  - `dependency-security-analyst@0.1.0` — sonnet (W1), dependency inventory, version pinning posture, known CVEs/GHSAs (static analysis), deprecation watch, license posture; produces SBOM-lite JSON
  - `data-access-analyst@0.1.0` — sonnet (W1), data-flow diagrams, DB/file/cache/serialization access patterns; cross-references Phase 1 transformations when available
  - `integration-analyst@0.1.0` — sonnet (W1), external integrations inventory (HTTP, message queues, webhooks); per-integration auth/timeout/retry/idempotency analysis with Mermaid integration map
  - `performance-analyst@0.1.0` — sonnet (W1), N+1 patterns, hot loops, blocking I/O, missing caching, memory-heavy operations, Streamlit rerun cost. Static analysis only.
  - `resilience-analyst@0.1.0` — sonnet (W1), error-handling audit (silent failures, secret leaks in logs), retry/circuit-breaker inventory, fallback chains, Streamlit page-level resilience
  - `security-analyst@0.1.0` — sonnet (W1), OWASP Top 10 (2021) coverage, input-validation audit, secrets in code, STRIDE threat model. Complements `dependency-security-analyst` (library CVEs)
  - `risk-synthesizer@0.1.0` — sonnet (W2), consolidates all W1 findings into unified risk register (markdown + JSON + CSV), severity matrix (likelihood × impact), ordered remediation backlog (AS-IS scope only). Cross-references Phase 1 features and use cases when available. Discovers no new findings.
  - `technical-analysis-challenger@0.1.0` — sonnet (W3, always ON), six adversarial checks: orphan IDs, contradictions, unverified claims, coverage gaps, AS-IS violations (target-tech leak detection), Streamlit-specific risks. Flags but does not rewrite.
- **Refactoring workflow supervisor (1 new agent, beta)** — top-level workflow agent for end-to-end refactoring/migration on a codebase. One layer above the phase supervisors: delegates each phase sequentially via the Agent tool, never performs analysis itself. Strict human-in-the-loop with mandatory pre-phase brief (including a schematic of the upcoming phase's parallelization) and post-phase recap (with next-phase preview). Designed for extension to later phases:
  - `refactoring-supervisor@1.0.0` — **MAJOR milestone**: workflow now covers the full AS-IS→TO-BE journey (Phases 0–4). Coordinates Phase 0 (`indexing-supervisor`), Phase 1 (`functional-analysis-supervisor`), Phase 2 (`technical-analysis-supervisor`), Phase 3 (`baseline-testing-supervisor`), and Phase 4 (`refactoring-tobe-supervisor` — first phase with target tech: Spring Boot + Angular). Bumped from 0.3.0 to 1.0.0 to mark the milestone of cross-phase coverage. Updates: registered Phase 4 in phase registry; added Phase 4 schematic; updated bootstrap detection (`.refactoring-kb/`, `backend/`, `frontend/`); inverse drift rule (target tech allowed; AS-IS-only leaks forbidden) documented from Phase 4 onward; activation examples extended.
- **Functional Analysis pipeline (6 new agents, beta)** — supervisor pattern for **Phase 1 AS-IS Functional Analysis** of a refactoring/migration workflow. Reads the knowledge base produced by Phase 0 indexing (`.indexing-kb/`) and produces a complete functional understanding at `docs/analysis/01-functional/`. Strictly AS-IS — never references target technologies. Generic and reusable across migration scenarios; Streamlit-aware where applicable:
  - `functional-analysis-supervisor@0.1.0` — opus, single entrypoint, dispatches 5 sub-agents in 3 waves (W1 discovery / W2 behavior / W3 synthesis), produces traceability matrix + unresolved questions, escalates to user on ambiguity, default Streamlit-mode adjustments
  - `actor-feature-mapper@0.1.0` — sonnet (W1), actors + features + Actor×Feature matrix (tightly coupled because who-can-do-what is one concept)
  - `ui-surface-analyst@0.1.0` — sonnet (W1), screens + navigation graph + component tree, Streamlit-aware (page-as-screen, widgets-as-components, reactive transitions)
  - `io-catalog-analyst@0.1.0` — sonnet (W1), inputs + outputs + transformation matrix (functional perspective, not infrastructure)
  - `user-flow-analyst@0.1.0` — sonnet (W2), use cases + user flows + Mermaid sequence diagrams with reruns made explicit
  - `implicit-logic-analyst@0.1.0` — sonnet (W2), hidden validation, state machines, callback chains, magic numbers, silent fallbacks; complements (does not duplicate) `business-logic-analyst` from Phase 0
  - `functional-analysis-challenger@0.1.0` — sonnet (W3, opt-in; default ON in Streamlit mode), adversarial review for gaps, contradictions, unverified claims, AS-IS violations; flags but does not rewrite
- `examples/developer-java-example.md` — 3 scenarios: new CRUD endpoint, N+1 fix, code review against standards
- `examples/functional-analyst-example.md` — 3 scenarios: requirements reconstruction, acceptance criteria, CRUD matrix
- `evals/developer-java-eval.md` — 5 evals: CRUD happy path, N+1 fix, code review, Spring Security baseline, refusal of insecure shortcut
- `evals/functional-analyst-eval.md` — 5 evals: requirements reconstruction, acceptance criteria, gap analysis, CRUD matrix, scope-discipline (architecture refusal)
- `evals/software-architect-eval.md` — 5 evals: ADR with alternatives, architecture review, integration pattern, scope-discipline (code refusal), NFR quantification

### Fixed
- `claude-catalog/agents/functional-analyst.md` — updated stale skill reference `analysis/functional-analyst` → `analysis/functional-reconstruction` (left over from the rename in PR #3)

### Changed
- `functional-analyst` skill renamed to `functional-reconstruction` to eliminate the agent/skill name collision (the agent `functional-analyst` and the skill of the same name were ambiguous). The skill's purpose is unchanged: reconstructing functional behaviour from a codebase.
- `validate_catalog.py` — example/eval warnings now fire only for **stable** agents (the warning text already said "before promoting to stable"; the rule now matches the message). Beta agents and skills no longer trigger these warnings. Reduces noise from 116 warnings to 6 (the 5 genuinely missing examples/evals on stable agents + 1 model: opus justification).

### Added
- **Indexing pipeline (8 new agents, beta)** — supervisor pattern for indexing legacy Python codebases (with optional Streamlit) into a markdown knowledge base at `<repo>/.indexing-kb/`. Phase 1 only — indexing and understanding, not migration:
  - `indexing-supervisor@0.1.0` — opus, single entrypoint, dispatches sub-agents in 4 phases (structural / module fan-out / cross-cutting / synthesis), escalates to user on ambiguity
  - `codebase-mapper@0.1.0` — sonnet, structural inventory (tree, LOC, language stats, entrypoints)
  - `dependency-analyzer@0.1.0` — sonnet, external deps + internal import graph + cycles
  - `streamlit-analyzer@0.1.0` — sonnet, pages, session_state, widgets, caching, custom components, migration-relevant anti-patterns
  - `module-documenter@0.1.0` — sonnet, per-package API documentation (parallelizable)
  - `data-flow-analyst@0.1.0` — sonnet, DB / external APIs / file I/O / env vars / configuration
  - `business-logic-analyst@0.1.0` — sonnet, domain concepts, validation rules, business rules, state machines
  - `synthesizer@0.1.0` — sonnet, final consolidation (system overview, bounded context hypothesis, complexity hotspots, index page)
- `orchestrator@2.0.0` — promoted from skill to **agent** (`model: opus`, `tools: Read, Glob, Agent`). Stack-agnostic meta-orchestrator: dynamically discovers installed agents (no hardcoded list), decomposes requests into a phase-based dependency graph, dispatches specialists in parallel where independent, and synthesises their outputs into a unified result. Replaces the previous skill-based orchestrator (1.1.0).
- `developer-frontend@0.1.0` — new agent: multi-framework frontend developer (Angular, React/Next.js/TanStack, Vue 3, Qwik, Vanilla JS/TS); auto-detects stack and loads only relevant skills

### Removed
- `orchestrator` skill (superseded by `orchestrator` agent at 2.0.0 — the skill could only describe plans, the agent actually dispatches them)
- `migration-orchestrator` skill — language/stack-specific workflow template; subsumed by the general meta-orchestrator agent which handles any migration scenario through dynamic agent discovery
- `porting-orchestrator` skill — same rationale as migration-orchestrator
- 36 new skills published to marketplace: `tech-analyst`, `java-expert`, `spring-architecture`, `spring-data-jpa`, `spring-expert`, `postgresql-expert`, `backend-documentation`, `doc-expert`, `documentation-orchestrator`, `frontend-documentation`, `functional-document-generator`, `angular-expert`, `ngrx-expert`, `rxjs-expert`, `css-expert`, `design-expert`, `qwik-expert`, `nextjs`, `react-expert`, `tanstack-query`, `tanstack-start`, `tanstack`, `vanilla-expert`, `vue-expert`, `backend-orchestrator`, `frontend-orchestrator`, `migration-orchestrator`, `orchestrator`, `porting-orchestrator`, `python-expert`, `streamlit-expert`, `dependency-resolver`, `refactoring-expert`, `caveman-commit`, `caveman-review`, `caveman`

### Changed
- `claude-catalog/agents/` — indexing pipeline agents grouped under `agents/indexing/` subdirectory for organization (8 files moved). Marketplace stays flat per existing convention.

### Fixed
- `validate_catalog.py` — agents directory scan now uses `rglob` (recursive) to support thematic subdirectories like `agents/indexing/`. Skills already used `rglob`; this aligns the two.
- `validate_catalog.py` — added `check_marketplace_sync`: every agent/skill in catalog must have a matching entry in `claude-marketplace/catalog.json` or the PR is blocked
- `validate_catalog.py` — skills scan now uses `rglob` to handle subdirectory structure
- `validate_marketplace.py` — added `skill` as valid tier; fixed path convention for skills (`skills/{name}.md`); orphan check now covers `skills/` directory; all warnings promoted to errors
- `validate_catalog.py` — added `check_model_conventions`: enforces model: haiku for skills, model: sonnet for general orchestrator, model: haiku for specialized orchestrators, model: sonnet/opus for agents; warns on model: opus usage
- `validate_catalog.py` — added `check_orchestrator_parallel_section`: warns if orchestrator skill is missing `## Parallel execution` section

### Changed
- All 37 skills in `claude-catalog/skills/` — add `name`, `tools: Read`, `model: haiku` frontmatter fields; rewrite `description` to start with "Use when/for/to"; add `## Role` section; remove `$ARGUMENTS` template artefact; translate `utils/caveman.md` body to English UK
- `orchestrator@1.1.0` — model upgraded haiku → sonnet; added `## Parallel execution` section with independence criterion, dependency graph pattern (anchor → fan-out → convergence), structured `parallel_plan` YAML output format, worktree isolation guidance, and concrete parallelization examples
- `backend-orchestrator@1.1.0` — added `## Parallel execution` section with independence criterion, phase model, and backend-specific parallelizable pairs (postgresql-expert ∥ java-expert; spring-expert ∥ test-writer) and sequential constraints
- `frontend-orchestrator@1.1.0` — added `## Parallel execution` section with frontend-specific parallelizable pairs (design-expert ∥ css-expert; component impl ∥ unit tests) and sequential constraints
- `migration-orchestrator@1.1.0` — added `## Parallel execution` section with migration-specific parallel rules (independent bounded contexts, FE ∥ BE when API contract is stable)
- `porting-orchestrator@1.1.0` — added `## Parallel execution` section with porting-specific parallel rules (independent features, FE ∥ BE when API contract defined)

### Added
- `java-spring-standards@1.0.0` — skill: Java/Spring Boot standards (package structure, layering, testing, error handling, logging, security, observability)
- `testing-standards@1.0.0` — skill: testing principles, scenario taxonomy, JUnit 5 + pytest + Jest templates
- `accenture-branding@1.0.0` — skill: Accenture brand palette, python-pptx constants, CSS template; migrated from policies/
- `rest-api-standards@1.0.0` — skill: REST design rules, HTTP methods, status codes, RFC 7807, OpenAPI 3.1

### Changed
- `developer-java@1.1.0` — delegates standards to java-spring-standards, testing-standards, rest-api-standards skills
- `test-writer@0.2.0` — delegates to testing-standards and java-spring-standards skills
- `code-reviewer@0.2.0` — delegates to java-spring-standards, testing-standards, rest-api-standards skills (fulfills v1.0 TODO)
- `api-designer@0.2.0` — delegates to rest-api-standards skill
- `presentation-creator@0.2.0` — delegates to accenture-branding skill
- `document-creator@0.2.0` — delegates to accenture-branding skill

### Removed
- `policies/accenture-branding.md` — migrated to skill
- `policies/java-spring-conventions.md` — merged into java-spring-standards skill

### Documentation
- `README.md` — updated: skills layer, repo structure, full capability+skill tables, corrected PPTX link
- `docs/quick-start.md` — updated: skills explanation, setup script instructions, full capability list
- `CONTRIBUTING.md` — updated: skill workflow, skill PR requirements
- `how-to-write-a-capability.md` — updated: section 0 on skills (format, constraints, composition)
- `GOVERNANCE.md` — updated: capability types table (agent vs. skill), lifecycle states
- `review-checklist.md` — updated: section 9 for skill-specific checks
- `scripts/new-capability.sh` — updated: `--type skill` flag for skill scaffolding
- `CLAUDE.md` (root) — created: project-level instructions for documentation maintenance rule


### Added
- Initial catalog structure
- `software-architect@1.0.0` — full capability
- `functional-analyst@1.0.0` — full capability
- `developer-java@1.0.0` — full capability
- `technical-analyst@0.1.0` — initial draft (beta)
- `developer-python@0.1.0` — initial draft (beta)
- `code-reviewer@0.1.0` — initial draft (beta)
- `test-writer@0.1.0` — initial draft (beta)
- `debugger@0.1.0` — initial draft (beta)
- `api-designer@0.1.0` — initial draft (beta)
- `documentation-writer@0.1.0` — initial draft (beta)
- `presentation-creator@0.1.0` — Accenture-branded PPTX creator for project/estimation presentations (beta)
- `document-creator@0.1.0` — Accenture-branded PDF/DOCX creator for project/estimation documents (beta)
- `policies/accenture-branding.md` — brand specification: color palette, typography, CSS/python-pptx constants

---

## Release format reference

```
## [software-architect@1.1.0] - 2026-05-01

### Changed
- Enhanced trade-off analysis output format to include cost dimension
- Added explicit guidance for cloud-native patterns

## [software-architect@1.0.0] - 2026-04-19

### Added
- Initial release
```

### Change types

- `Added` — new capability or new section in existing capability
- `Changed` — behavior change, prompt improvement, model change
- `Fixed` — bug fix in prompt (e.g. missing instruction causing wrong output)
- `Deprecated` — capability will be removed in a future release
- `Removed` — capability removed from marketplace
- `Breaking` — name, description, or tools change requiring consumer action
