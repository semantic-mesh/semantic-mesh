# Domain Contracts

Domain Contracts connect the business context of autonomous domains: what they
mean, own, offer, require and guarantee. They relate capabilities, data and
interactions to the business value streams in which people, software and AI
participate.

The Domain Contract is the root object at a domain's boundary. One manifest
connects independent contracts; adopt only the modules that solve a real
problem.

Publication version 0.1.0.

## First core profile

The first pass is limited to a minimum shared model: artifact identity and
revision, domain ownership, capabilities and result meaning, the interaction
that exposes a capability, and consumer dependencies. Process, agent,
data-product and outcome-measurement profiles, and a full business-object
catalogue, stay exploratory examples outside that minimum.

[Read the full core-definition review draft on GitHub.](definitions/core-draft.md)
It proposes the concepts, relationships and conformance expectations for
that pass. The exchange format, validation rules and compatibility policy
are under review. A validator, a registry and a runtime remain future
implementation work.

Detailed maintainer review pending.

Four labels stay distinct:

| Label | Meaning in this publication |
| --- | --- |
| Publication version | The state of this concept publication. The current value is 0.1.0. |
| Specification or profile version | A future agreed set of model and exchange rules. None is issued here. |
| Artifact identity and revision | A reproducible state of one provider artifact and the promises it makes. |
| Consumer acceptance | The consumer's own decision to accept that state against its requirements. |

## Modules at a glance

| Module | Business question | Existing specification | Open additional need | Status / Example |
|---|---|---|---|---|
| Domain Manifest | Who owns this boundary, what is it for, and which contracts compose it? | — (packaging is Semantic Mesh-specific) | Agreed required fields; identifier and reference grammar | Illustrative in the [Customer Accounts](examples/README.md#customer-accounts) / [Identity](examples/README.md#identity) examples |
| Capability Contract | What can this domain do, with which inputs and dependencies? | — (capability narrative is Mesh-specific); link operations via OpenAPI/AsyncAPI where they exist | Dependency reference; result meaning; inputs | Illustrative ([openRetailAccount](examples/README.md#capability), [verifyCustomerIdentity](examples/README.md#capability-1)) |
| Consumer dependency | What does this domain require from a provider capability, and which revision does it accept? | — | Directed dependency, required promises, accepted revision and local interpretation. Proposed as a core relationship in the [Core review draft on GitHub](definitions/core-draft.md), not as a new mapping language or engine | Illustrative dependency draft: [Customer Accounts depends on Identity](examples/README.md#how-the-domains-connect) |
| Interaction Contract | Which APIs, events and commands expose that meaning? | [OpenAPI](https://spec.openapis.org/oas/latest.html) (HTTP); [AsyncAPI](https://www.asyncapi.com/docs/reference/specification/latest) (messages) | Stable `$ref` to published API files; pin spec versions in a later profile | Reference-intended from [Account events and KYC request](examples/README.md#interaction) and [Identity KYC events](examples/README.md#interaction-1) |
| Data Contract | What data does the domain publish, including its own KPI observations, with which meaning, ownership and quality commitments? | [DPROD](https://ekgf.org/dprod/) for data-product metadata | How domain, capability and process references attach; quality rules tied to Mesh ids | Illustrative [Retail account applications](examples/README.md#data-product) and [KYC results](examples/README.md#data-product-1); DPROD conformance not claimed |
| Business Object Contract | What do key terms mean, and how do they map at the handoff? | — | One worked mapping with two local meanings | Illustrative [Retail account business objects](examples/README.md#business-object) (`kycCheckResult` ↔ `kycCheckCompleted`) |
| Process Contract | What triggers, outcomes and handoffs cross the boundary? | — | Correlation and abort rules for outcome KPIs | Illustrative [Open retail account process](examples/README.md#process) |
| Agent Contract | What may an AI agent know and do, and where must humans decide? | — | Runtime authorization binding; permission vocabulary | Illustrative [Onboarding assistant](examples/README.md#agent) |
| Outcome measurement (cross-cutting) | How is a visible outcome measured? | [Apache Ossie (incubating)](https://ossie.apache.org/) as candidate exchange for semantic/metric models | Explicit Ossie mapping, version and validation | Named in examples as **candidate** only: [Time to open in the Data Contract example](examples/README.md#data-product); [Time to complete KYC check in the Data Contract example](examples/README.md#data-product-1) |

Publication version **0.1.0** labels this concept publication. It is not a schema version, not a specification or profile version, and not an accepted provider revision.

## Domain Manifest

A Domain Manifest connects a domain's purpose, bounded context, owner, version
and contract references. Example `owner` values such as `user:…` are
illustrative reachability tokens, not a complete ownership model.

[Customer Accounts manifest](examples/README.md#customer-accounts).
For comparison, [Identity manifest](examples/README.md#identity).

## Business Object Contract

Meaning, identity, states and mappings within a bounded context.

[Retail account business objects](examples/README.md#business-object).

## Capability Contract

What the domain can do, with inputs and dependencies.

[openRetailAccount](examples/README.md#capability).
Provider example: [verifyCustomerIdentity](examples/README.md#capability-1).

## Consumer dependency

What this domain requires from a provider capability, and which revision it
accepts.

[Customer Accounts depends on Identity](examples/README.md#how-the-domains-connect).

## Interaction Contract

APIs, events and commands linked to their business meaning.

[Account events and KYC request](examples/README.md#interaction).
Provider example: [Identity KYC events](examples/README.md#interaction-1).

## Data Contract

A Data Contract describes a domain's published data product: its structure,
meaning, ownership, quality commitments and access. A data product can
include business facts or the domain's own KPI observations. For KPI
reporting, consumers need to identify the metric definition and the
measurement context behind each value.

The current examples describe source events and candidate measurements. A
KPI reporting profile remains to be agreed, including definition references,
units, population, observation or reporting period, aggregation where
applicable, and data-quality expectations.

[Retail account applications](examples/README.md#data-product).
Provider example: [KYC results](examples/README.md#data-product-1).

## Outcome measurement

A visible outcome is measured in the domain's Data Contract. The current
examples describe those measurements as candidates.

[Time to open in the Data Contract example](examples/README.md#data-product).
Provider example: [Time to complete KYC check in the Data Contract example](examples/README.md#data-product-1).

## Process Contract

Triggers, outcomes and handoffs across domain boundaries.

[Open retail account process](examples/README.md#process).

## Agent Contract

Purpose, knowledge, actions, permissions and human control points.

[Onboarding assistant](examples/README.md#agent).

## Sources

- [Definitions](definitions/README.md): index for this directory, including
  the [Core review draft on GitHub](definitions/core-draft.md), the conceptual
  review draft for discussion. A file in that directory is an approved
  definition only after the RFC process records that decision.
- [Examples](examples/README.md): the Customer Accounts example, maintained
  separately from these descriptions.

## Reuse what already works

Reference existing API, event and data contracts. Add the context that connects
them, without requiring domains to replace their internal models or technology.
Build on existing standards and specifications where they fit:

- [OpenAPI](https://spec.openapis.org/oas/latest.html) for describing HTTP APIs.
- [AsyncAPI](https://www.asyncapi.com/docs/reference/specification/latest) for describing message-driven interfaces.
- [Apache Ossie (incubating)](https://ossie.apache.org/), formerly Open Semantic Interchange (OSI), for exchanging semantic models across data, analytics and AI tools.
- [DPROD](https://ekgf.org/dprod/) for describing data products and their metadata.

The [Customer Accounts example](examples/README.md) is where this boundary
context is shown in YAML.

[Bring a use case](https://github.com/semantic-mesh/semantic-mesh/issues).
