# Architecture

Publication version 0.1.0. This overview is an editorial summary, not the complete
whitepaper or a normative specification.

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

Semantic Mesh proposes a semantically federated enterprise architecture connected
by versioned, machine-readable Domain Contracts. Domains make their meaning,
responsibilities, capabilities and dependencies explicit. The aim is to enable
people, software and AI to work across domain boundaries, with shared requirements
checked during integration rather than repeatedly reconstructed afterwards.

## Domain Contracts and autonomy

A Domain Contract exposes a selected, reviewed description of a domain's boundary:
what it means, owns, offers, requires and guarantees. Purpose and intended outcomes
explain why its capabilities exist; measures such as KPIs make progress assessable.
Contracts connect that business context to the interfaces and dependencies used
by other domains.

Domain-Driven Design supplies bounded contexts and their ubiquitous language.
Different contexts may use the same word differently. A semantic relationship
must describe that difference rather than silently treating the concepts as equal.
This context extends beyond analytical data to capabilities, APIs, events,
business objects, KPIs and agent-facing services.

Domains decide how to organize their internal knowledge and implement services.
They retain authority over their models and operational data; domain experts
validate the meaning published for others to use.

## Build on existing IT

Semantic Mesh is intended to extend existing IT through shared contracts and
interoperable tooling. Adoption should not require a separate Semantic Mesh
platform or the replacement of established systems. Existing API, event and data
contracts can be referenced rather than duplicated.

Reusable domain context and checks during integration can reduce repeated
registration and retrospective evidence gathering. Describing a policy does not
enforce it or satisfy a regulatory obligation by itself; checks require
implementations and evidence.

## Example: household insurance claims

This fictional example illustrates the architecture, not an implemented service
or an approved contract format.

![Household Claims, Policy and Payments collaborate across domain boundaries through contracts.](household-claims.svg)

The Household Claims domain aims to settle covered household insurance claims
correctly and promptly. It measures progress, for example through settlement time.
The KPI's meaning includes which events start and end that measurement.

Household Claims needs coverage information from Policy. Policy describes its
coverage-check capability, the meaning of its result, its owner and API reference.
Household Claims records its dependency and the version it consumes, including
any differences in meaning between the two contexts.

For this fictional scenario, "coverage confirmed" is a result supplied by Policy,
while "payout approved" is a settlement decision owned by Household Claims. The
former does not imply the latter. People, software and AI using these results
need to preserve that distinction at the handoff.

The illustrative value stream runs from claim submission through coverage
assessment and a settlement decision to a payout by Payments when applicable.
Contracts connect the capabilities and responsibilities at each handoff.

An AI agent assisting with a claim can use this context to identify a relevant
capability and its constraints. Invoking it still requires runtime authorization
and any required human decision. A change to what a coverage result means must
also be visible to Household Claims, even if the API's data structure is unchanged.

See [Domain Contracts](../contracts/README.md) for the current conceptual structure
and the status of contract definitions and examples.

Background: [whitepaper source and publication status](whitepaper.md).
