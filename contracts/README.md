# Domain Contracts

Domain Contracts connect the business context of autonomous domains: what they
mean, own, offer, require and guarantee. They relate capabilities, data and
interactions to the business value streams in which people, software and AI
participate.

The Domain Contract is the root object at a domain's boundary. One manifest
connects independent contracts; adopt only the modules that solve a real
problem.

Publication version 0.1.0.

## Domain Manifest

A Domain Manifest connects a domain's purpose, bounded context, owner, version
and contract references.

## Business Object Contract

Meaning, identity, states and mappings within a bounded context.

## Capability Contract

The business outcome a domain can deliver, with inputs and dependencies.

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
- [DPROD](https://ekgf.github.io/dprod/) for describing data products and their metadata.

The [Customer Accounts example](examples/README.md) is where this boundary
context is shown in YAML.

[Bring a use case](https://github.com/semantic-mesh/semantic-mesh/issues).
