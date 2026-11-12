# Domain Contracts

One manifest connects independent contracts. Adopt only the modules that solve
a real problem.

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

This is the existing conceptual structure, not a released schema. No contract
YAML or example YAML has been approved or published yet. Serialization,
compatibility rules and conformance checks remain future work.

- [Definitions](definitions/README.md): canonical contract YAML when approved.
- [Examples](examples/README.md): fictional example YAML, maintained separately.

## Reuse what already works

Reference existing API, event and data contracts. Add the context that connects
them. [Bring a use case](https://github.com/semantic-mesh/semantic-mesh/issues).
