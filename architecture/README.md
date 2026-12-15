# Architecture

Publication version 0.1.0.

## Problem and proposal

As enterprise IT grows, business domains must keep the same responsibilities
aligned across architecture catalogs, service management, privacy documentation,
security reviews and API platforms. Each additional platform brings registration
and coordination work, while the meaning of services and dependencies often
remains implicit.

This fragmentation makes it harder to connect domain capabilities into business
value streams. It also limits AI: access to APIs or reporting data does not by
itself explain business responsibilities, process handoffs or the meaning of an
action. AI needs this context to participate within business workflows.

Semantic Mesh is a semantically federated enterprise architecture connected by
versioned, machine-readable Domain Contracts. Domains make their meaning,
responsibilities, capabilities and dependencies explicit. People, software and
AI work across domain boundaries with shared requirements checked during
integration.

## Domains and bounded contexts

In this publication, a domain is treated as one bounded context: a
coherent area of business meaning and responsibility, with its own
ubiquitous language. Inside that boundary the domain decides how to
organize knowledge, models and systems. The interior stays autonomous.
Domain experts validate the meaning published for others to use.

Different contexts may use the same word differently. A semantic
relationship must describe that difference rather than silently treating
the concepts as equal. That context extends beyond analytical data to
capabilities, APIs, events, business objects, outcome KPIs and
agent-facing services.

## How domains talk

Domains collaborate at their boundaries. They do not share a single
enterprise-wide domain model or technology stack. A Domain Contract makes the
published meaning of a boundary explicit: who owns the domain, how to reach it,
what it can do, the visible outcomes it delivers, and how others interact
with it. In the enterprise, those ports can be consumed by platform
integration tools, governance tools, other domains, and AI agents.

![A single bounded context with Context ports (owner, contact) feeding metadata to platform integration and governance tools, and Interaction ports (outcomes, capabilities, interactions) feeding business consumption by other domains and AI agents.](how-domains-talk.svg)

Semantic Mesh sits at those boundaries. Existing systems remain inside the
domain. An adapter at the boundary exposes the contracted meaning from
whatever implements the domain. When one domain consumes another, an
anti-corruption layer translates the provider's language into the
consumer's, so foreign terms do not leak into the interior model. The
handoff keeps differences in meaning visible.

Ownership is visible at the handoff. A domain can publish an early
boundary description for review and complete its ports as meaning is
agreed. Catalogue registration and business execution stay distinct:
publication defines expectations that integrations and runtime systems
carry out.

## The Domain Contract as root

The Domain Contract is the root object at a domain's boundary. It composes the
contracts that describe that boundary:

- **Domain Manifest** — purpose, bounded context, owner, version and references
  to the composed contracts.
- **Capability Contract** — what the domain can do, with inputs and
  dependencies.
- **Interaction Contract** — APIs, events and commands linked to their business
  meaning.
- **Data Contract** — structure, semantics, quality and ownership of outcome
  KPIs and data products.
- **Business Object Contract** — meaning, identity, states and mappings within
  the bounded context.
- **Process Contract** — triggers, outcomes and handoffs across domain
  boundaries.
- **Agent Contract** — purpose, knowledge, actions, permissions and human
  control points.

![A Domain Contract shown as a document. Inside it, named modules: Domain Manifest, Capability Contract, Interaction Contract, Data Contract, Business Object Contract, Process Contract, and Agent Contract. A published version and date stamp sit at the bottom left.](domain-contract.svg)

Working assumption for this publication: the Domain Contract is a root
manifest that references optional modules. Adopt the modules that solve a
real problem. The Domain Contract grows with the enterprise; a new
contract type is added when a real problem justifies it.

See [Domain Contracts](../contracts/README.md) for the current structure of
these modules.

## Build on existing IT

Semantic Mesh extends existing IT through shared contracts and
interoperable tooling. Existing integration and governance platforms can
provide adapters; adoption builds on established systems. Existing API,
event and data contracts can be referenced rather than duplicated.

![A bounded context with an adapter at the boundary between interior systems and Semantic Mesh ports. Inside the domain: domain knowledge documentation (graph), 3rd party systems, custom applications, and further internals.](existing-it.svg)

Reusable domain context and checks during integration reduce repeated
registration and retrospective evidence gathering. Policy in a contract is
carried out by implementations and evidence in the tools the enterprise already
runs.

The [Customer Accounts example](../contracts/examples/README.md) shows two
domains collaborating at a retail-banking boundary.
