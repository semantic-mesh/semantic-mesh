# Semantic Mesh

**Business context across domain boundaries.**

**Status:** Concept proposal · Publication 0.1.0 · Seeking contributors

**Published:** architectural concept, principles, illustrative Customer Accounts /
Identity example, licensing and contribution rules.

**Next:** one reviewed handoff between Customer Accounts and Identity
(capability reference, result meaning, change rules).

Semantic Mesh proposes how business domains describe responsibilities,
capabilities and interactions so people, software and AI can work across
domain boundaries. Domains stay autonomous inside their bounded context.
At the boundary, a Domain Contract makes meaning explicit and connects
existing API, event and data specifications so teams can reuse that
context across enterprise tools.

This publication includes the architectural concept, principles and
illustrative examples. Domain owners, enterprise architects and platform
vendors are invited to help define the first shared profile.

- Primary: [Review the Customer Accounts example](contracts/examples/README.md)
- Secondary: [Discuss participation](CONTRIBUTING.md)

![A single bounded context as a rounded rectangle, with a dark purpose at the core. Grey Context ports (owner, contact) sit on the top edge; green Interaction ports (outcomes, capabilities, interactions) sit on the sides and bottom.](architecture/bounded-context.svg)

## What contracts at the boundary enable

<table class="benefit-grid">
  <tr>
    <td><a href="#business-in-the-lead">Business in the lead</a></td>
    <td><a href="#one-meaning-at-the-handoff">One meaning at the handoff</a></td>
    <td><a href="#ai-ready-operations">AI-ready operations</a></td>
  </tr>
  <tr>
    <td><a href="#composable-enterprise">Composable enterprise</a></td>
    <td><a href="#clear-accountability">Clear accountability</a></td>
    <td><a href="#time-to-outcome">Time to outcome</a></td>
  </tr>
</table>

### Business in the lead

Semantic Mesh puts domain members in the lead. They focus on the
domain's business and on overall efficiency. Teams often describe the
same responsibilities in architecture, service, API and data tools.
Semantic Mesh proposes a maintained domain description that those tools
can reference or import. Existing platform capabilities can turn Domain
Contracts into registration and infrastructure artefacts where the
enterprise already runs them.<sup><a href="#fn-ea">1</a></sup>
<sup><a href="#fn-itam">2</a></sup> <sup><a href="#fn-integrations">3</a></sup>

<ol class="benefit-notes">
<li id="fn-ea">Peer-reviewed enterprise-architecture surveys (2012–2013): in a survey of 123 practitioners, 67% regarded information collection as very time-consuming (Hauder, Farwick and colleagues, <a href="https://doi.org/10.1109/HICSS.2013.200">HICSS 2013</a>); a related survey of 140 practitioners reported 62% (Roth, Hauder, Farwick and colleagues, <a href="https://aisel.aisnet.org/wi2013/58">Wirtschaftsinformatik 2013</a>). These figures describe repository documentation effort, not a Semantic Mesh result.</li>
<li id="fn-itam">Flexera's <a href="https://info.flexera.com/ITAM-REPORT-State-of-IT-Asset-Management">2026 State of ITAM</a> survey (n=512) reported an 8% allocation of ITAM software-responsibility time for integrating asset data with CMDBs. Licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Scope is ITAM software-responsibility mix, not enterprise IT time overall.</li>
<li id="fn-integrations">MuleSoft's <a href="https://www.deloittedigital.com/content/dam/digital/us/documents/alliances/alliance-20240219-mulesoft-connectivity-benchmark-report.pdf">2024 Connectivity Benchmark</a> (n=1,050 IT leaders) estimated that IT teams spent 37% of their time designing, building and testing new custom integrations. That figure is an upper bound on custom-integration labor, not a Semantic Mesh saving.</li>
</ol>

Semantic Mesh eases value-stream integrations through shared enterprise
standards. Cross-cutting governance registrations are proposed to be
implemented once from the Domain Contract into the tools the enterprise
already runs. A first pilot would test how much repeated entry this
avoids and what effort remains for mappings, review and maintenance.

### One meaning at the handoff

The domain states meaning once at the boundary. A Domain Contract gives
people, software and AI explicit context: who owns the domain, how to
reach it, what it can do, the visible outcomes it delivers, and how
others interact with it. Provider and consumer may pursue different
goals; they agree how an exchanged result is interpreted and which party
owns the next decision. Those mappings keep differences visible and give
a basis for reviewing change.

### AI-ready operations

Domain Contracts propose a metadata flow: when a boundary description is
published or updated, existing enterprise tools can register and govern
data products, outcome KPIs, APIs as interactions, and capabilities in
enterprise architecture management, data-product platforms and agent
registries. From these semantics, an enterprise-wide contract-driven
semantic layer stays current by push from the domains. That layer is the
foundation for faster AI use cases: structured data and its semantic
description are maintained with the architecture. Business events and
runtime agent actions use that published context in the systems that
execute them. An agent at the boundary is a published capability with a
purpose, allowed actions and human control.

### Composable enterprise

The same contract supports in-house implementation in existing
software-engineering processes, integration of standard software, or
both. Existing systems stay inside the domain; an adapter at the
boundary exposes the contracted meaning. An open standard lets several
platforms implement the same interfaces while each product keeps its
freedom of delivery. What stays strategic is the enterprise's own
business, its domains, its data, and how things connect—through own
implementations and third-party systems alike.

### Clear accountability

Ownership is visible at the handoff. The domain that publishes the
contract is the owner others can reach: it stands behind the purpose,
outcomes and interactions at the boundary. Speed follows from doing
only what the domain owns. New work starts with a responsible domain
and a mandate, covering short innovation probes and long-running lines
of work.

### Time to outcome

Existing platform capabilities can start boundary infrastructure from
the Domain Contract so registration, implementation and publication of a
data product or an AI agent follow from that description. A domain can
publish an early description for review as soon as the boundary is
named. The proposed lifecycle distinguishes that draft from a validated
release on which consumers can depend. Ports complete as meaning is
agreed, and content grows with the work. Required fields, approval rules
and compatibility checks will be defined with the first shared profile.

## Example: Customer Accounts

Customer Accounts publishes a Domain Contract for retail current accounts.
`openRetailAccount` is the capability that opens the account. Time to
open is the visible outcome it delivers. That outcome KPI is
event-driven: it starts at `applicationSubmitted` and ends at
`accountOpened`. Outcome KPIs are a candidate exchange with
[Apache Ossie (incubating)](https://ossie.apache.org/); the mapping is
part of the next shared-profile work.

[Customer Accounts Domain Contract](contracts/examples/customer-accounts.yaml)

The complete collaboration with Identity—and the open review items for
capability reference, result meaning and change rules—is on the
[Customer Accounts example](contracts/examples/README.md).

## Explore Semantic Mesh

- [Architecture](architecture/README.md): what a domain is, how domains talk, and the Domain Contract as root.
- [Example](contracts/examples/README.md): Customer Accounts and Identity at a retail-banking boundary.
- [Principles](principles/README.md): seven principles guiding Semantic Mesh.
- [Contracts](contracts/README.md): the Domain Contract and the modules it composes.

Public site: [semanticmesh.io](https://semanticmesh.io). Maintained by the
[semantic-mesh organization](https://github.com/semantic-mesh).

## Participate

Review the [Customer Accounts example](contracts/examples/README.md), discuss a
joint organisational review by email
([azmir.abdi@gmx.de](mailto:azmir.abdi@gmx.de)), or contribute on GitHub. See
[Participate](CONTRIBUTING.md) for the full invitation,
[governance](GOVERNANCE.md) and the [RFC process](rfcs/README.md).

## Further information

- [Legal notice / Impressum](LEGAL.md)

Website tooling for local development: [website/README.md](website/README.md).
