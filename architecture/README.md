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

Semantic Mesh proposes technology-neutral Domain Contracts: machine-readable
descriptions of a domain's meaning, responsibilities, capabilities and
dependencies at the boundary. People, software and AI can use that context
when an implementation checks the requirements the parties have agreed.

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

Domains collaborate through published contracts, capability interactions and
data products. A Domain Contract describes who owns a boundary, what the
domain offers and how others can use it. Tools and agents can read this
description to understand the published context.

A consuming domain calls a provider's capability and receives a business
result. The consumer owns its interpretation of that result and any decision
that follows.

A domain can also report its own KPIs as a data product described by a Data
Contract. The domain owns the metric definitions and the observations it
publishes. The contract describes their meaning, structure, quality and
access; the domain's implementation measures, calculates and makes the data
available. Other domains, analytics tools and governance tools can use those
observations in their own context.

Platform integration tools, governance tools, other domains and AI agents can
read the published description or take part in a capability exchange. The same
party can take more than one of these roles.

![A publishing domain makes contract metadata available to tools and agents. A consuming domain sends a capability call to the provider and receives a business result. The publishing domain also makes its own KPI observations available to KPI consumers through a data product described by a Data Contract.](how-domains-talk.svg)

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

- **Domain Manifest** — the root: purpose, bounded context, owner, contact and
  references to optional modules.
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

![The Domain Manifest identifies the domain and references optional modules: Capability, Interaction, Data, Business Object, Process and Agent contracts. Dashed boxes denote those references. A publication note names publication 0.1.0 and is not a conformance mark.](domain-contract.svg)

One Domain Manifest identifies the domain and references its optional contract
modules.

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

![Interior systems sit inside a bounded context. An adapter is drawn on the boundary. One contract surface groups owner and contact as responsibility, and outcomes, capabilities and interactions as published interfaces.](existing-it.svg)

The figure is one possible implementation pattern. A shared system can serve
more than one domain. The domain that publishes the contract remains
responsible for it.

A contract gives existing tools a reusable description of domain context and
of the checks an integration is expected to perform. Implementations and
evidence in the tools the enterprise already runs carry out the policy the
contract describes.

The [Customer Accounts example](../contracts/examples/README.md) shows two
domains collaborating at a retail-banking boundary.
