# Domain Contracts

Domain Contracts connect the business context of autonomous domains: what they
mean, own, offer, require and guarantee. They relate capabilities, data and
interactions to the business value streams in which people, software and AI
participate.

The Domain Contract is the root object at a domain's boundary. One manifest
connects independent contracts; adopt only the modules that solve a real
problem.

Publication version 0.1.0.

## Modules at a glance

| Module | Business question | Existing specification | Open additional need | Status |
|---|---|---|---|---|
| Domain Manifest | Who owns this boundary, what is it for, and which contracts compose it? | — (packaging is Semantic Mesh-specific) | Agreed required fields; identifier and reference grammar | Illustrative in Customer Accounts / Identity examples |
| Capability Contract | What can this domain do, with which inputs and dependencies? | — (capability narrative is Mesh-specific); link operations via OpenAPI/AsyncAPI where they exist | Dependency reference; result meaning; inputs | Illustrative (`openRetailAccount`, `verifyCustomerIdentity`) |
| Interaction Contract | Which APIs, events and commands expose that meaning? | [OpenAPI](https://spec.openapis.org/oas/latest.html) (HTTP); [AsyncAPI](https://www.asyncapi.com/docs/reference/specification/latest) (messages) | Stable `$ref` to published API files; pin spec versions in a later profile | Reference-intended from example interactions |
| Data Contract | What data product is published, with which semantics and quality? | [DPROD](https://ekgf.org/dprod/) for data-product metadata | How domain, capability and process references attach; quality rules tied to Mesh ids | Illustrative data-product drafts; DPROD conformance not claimed |
| Business Object Contract | What do key terms mean, and how do they map at the handoff? | — | One worked mapping with two local meanings | Illustrative (`kycCheckResult` ↔ `identityVerified`) |
| Process Contract | What triggers, outcomes and handoffs cross the boundary? | — | Correlation and abort rules for outcome KPIs | Illustrative open-account process |
| Agent Contract | What may an AI agent know and do, and where must humans decide? | — | Runtime authorization binding; permission vocabulary | Illustrative onboarding assistant |
| Outcome measurement (cross-cutting) | How is a visible outcome measured? | [Apache Ossie (incubating)](https://ossie.apache.org/) as candidate exchange for semantic/metric models | Explicit Ossie mapping, version and validation | Named in examples as **candidate** only |

Publication version **0.1.0** labels this concept publication. It is not a schema version and not a per-contract compatibility version.

## Domain Manifest

A Domain Manifest connects a domain's purpose, bounded context, owner, version
and contract references. Example `owner` values such as `user:…` are
illustrative reachability tokens, not a complete ownership model.

## Business Object Contract

Meaning, identity, states and mappings within a bounded context.

## Capability Contract

What the domain can do, with inputs and dependencies.

## Interaction Contract

APIs, events and commands linked to their business meaning.

## Data Contract

Structure, semantics, quality and ownership of a data product.

## Process Contract

Triggers, outcomes and handoffs across domain boundaries.

## Agent Contract

Purpose, knowledge, actions, permissions and human control points.

## Sources

- [Definitions](definitions/README.md): canonical contract YAML when approved.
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
