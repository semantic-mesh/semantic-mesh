# Domain Contracts

Domain Contracts connect the business context of autonomous domains: what they
mean, own, offer, require and guarantee. They relate capabilities, data and
interactions to the business value streams in which people, software and AI
participate. One manifest connects independent contracts; adopt only the modules
that solve a real problem.

The following modules describe the current conceptual structure. Their YAML
definitions have not yet been agreed or released.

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

## Publication status

This is the existing conceptual structure, not a released schema. Serialization,
compatibility rules and conformance checks remain future work.

A fictional unpublished example lives under [examples](examples/README.md). It
is a sketch for review, not an approved serialization or compatibility contract.
No contract definition YAML has been agreed.

- [Definitions](definitions/README.md): canonical contract YAML when approved.
- [Examples](examples/README.md): fictional example YAML, maintained separately.

## Reuse what already works

Reference existing API, event and data contracts. Add the context that connects
them, without requiring domains to replace their internal models or technology.
The intent is to build on existing standards and specifications where they fit:

- [OpenAPI](https://spec.openapis.org/oas/latest.html) for describing HTTP APIs.
- [AsyncAPI](https://www.asyncapi.com/docs/reference/specification/latest) for describing message-driven interfaces.
- [Apache Ossie (incubating)](https://ossie.apache.org/), formerly Open Semantic Interchange (OSI), for exchanging semantic models across data, analytics and AI tools.
- [DPROD](https://ekgf.github.io/dprod/) for describing data products and their metadata.

The first example should evaluate how to reference these descriptions and which
additional domain context is needed. No Semantic Mesh mappings, integration or
conformance to these specifications have been defined yet.

The [household insurance claims example](../architecture/README.md#example-household-insurance-claims)
illustrates how domain capabilities and dependencies form a business value stream.
Its contract YAML remains to be reviewed and published. The homepage uses a
separate fictional Customer Accounts sketch; that YAML is also unpublished.

[Bring a use case](https://github.com/semantic-mesh/semantic-mesh/issues).
