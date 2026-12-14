# Semantic Mesh

**Autonomy within domains. Explicit meaning at their boundaries.**

**Publication version 0.1.0**

Semantic Mesh is a domain-driven approach to semantically federated
enterprise architecture. Domains remain autonomous inside their bounded
context. At the boundary, a Domain Contract makes meaning explicit so
people, software and AI can work across domains without a single
enterprise-wide domain model or technology stack.

![A single bounded context as a rounded rectangle, with a dark purpose at the core and owner, contact, outcomes, capabilities, and interactions as ports on the boundary.](architecture/bounded-context.svg)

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
domain's business and on overall efficiency. The platform turns Domain
Contracts into runnable artifacts for registration and
infrastructure.<sup><a href="#fn-ea">1</a></sup>
<sup><a href="#fn-itam">2</a></sup> <sup><a href="#fn-integrations">3</a></sup>

<ol class="benefit-notes">
<li id="fn-ea">In a 2013 survey of 123 enterprise-architecture practitioners, 67% regarded information collection as very time-consuming (Hauder, Farwick and colleagues, <a href="https://doi.org/10.1109/HICSS.2013.200">HICSS 2013</a>). A related survey of 140 practitioners reported 62% (Roth, Hauder, Farwick and colleagues, <a href="https://aisel.aisnet.org/wi2013/58">Wirtschaftsinformatik 2013</a>).</li>
<li id="fn-itam">Flexera's <a href="https://info.flexera.com/ITAM-REPORT-State-of-IT-Asset-Management">2026 State of ITAM</a> survey reported an 8% allocation of ITAM software-responsibility time for integrating asset data with CMDBs. Licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</li>
<li id="fn-integrations">MuleSoft's <a href="https://www.deloittedigital.com/content/dam/digital/us/documents/alliances/alliance-20240219-mulesoft-connectivity-benchmark-report.pdf">2024 Connectivity Benchmark</a> estimated that IT teams spent 37% of their time designing, building and testing new custom integrations.</li>
</ol>

Semantic Mesh eases those value-stream integrations through enterprise
standards, and nearly replaces cross-cutting governance registrations:
the platform implements them once from the Domain Contract.

### One meaning at the handoff

The domain states meaning once at the boundary. A Domain Contract gives
people, software and AI the same explicit context: who owns the domain,
how to reach it, what it can do, the visible outcomes it delivers, and
how others interact with it. Others share the same purpose, the same
outcomes and the same accountability at the handoff.

### AI-ready operations

Contract events fire integration pipelines that register and govern data
products, including outcome KPIs, APIs as interactions, and capabilities in the
tools the enterprise already runs: enterprise architecture management,
data-product platforms and agent registries. The enterprise reacts to
business events that are already semantically described and usable in AI
use cases, instead of reconciling catalogues afterwards. From these
semantics, an enterprise-wide contract-driven semantic layer stays
current by push from the domains. That layer is the foundation for
faster AI use cases. Structured data and its semantic description, the
hardest part of those use cases, are done up front from the
architecture. An agent at the boundary is a published capability with a
purpose, allowed actions and human control.

### Composable enterprise

The same contract supports in-house implementation in existing
software-engineering processes, integration of standard software, or
both. Existing systems stay inside the domain; an adapter at the
boundary exposes the contracted meaning. Independence from provider and
vendor lock-in is the motivation for what is most strategic: the
enterprise's own business, its own domains, its data, and how things
connect. An open standard enables own implementations and third-party
systems.

### Clear accountability

Ownership is visible at the handoff. The domain that publishes the
contract is the owner others can reach: it stands behind the purpose,
outcomes and interactions at the boundary. Speed follows from doing
only what the domain owns. New work starts with a responsible domain
and a mandate. The same ownership covers short innovation probes and
long-running lines of work. Domain lifecycle states and transitions
make that responsibility explicit as the domain forms, operates and
changes.

### Time to outcome

The platform starts boundary infrastructure from the Domain Contract.
The domain does not first work out how to register, implement and
publish a data product or an AI agent: those steps follow from the
contract. A domain can register a contract as soon as the boundary is
named. The contract is valid from registration. Ports complete as
meaning is agreed, and content grows with the work.

## Example: Customer Accounts

Customer Accounts publishes a Domain Contract for retail current accounts.
`openRetailAccount` is the capability that opens the account. Time to
open is the visible outcome it delivers. That outcome KPI is
event-driven: it starts at `applicationSubmitted` and ends at
`accountOpened`. Outcome KPIs are exchanged with
[Apache Ossie (incubating)](https://ossie.apache.org/).

[Customer Accounts Domain Contract](contracts/examples/customer-accounts.yaml)

The complete collaboration with Identity is on the
[Customer Accounts example](contracts/examples/README.md).

## Explore Semantic Mesh

- [Architecture](architecture/README.md): what a domain is, how domains talk, and the Domain Contract as root.
- [Example](contracts/examples/README.md): Customer Accounts and Identity at a retail-banking boundary.
- [Principles](principles/README.md): seven principles guiding Semantic Mesh.
- [Contracts](contracts/README.md): the Domain Contract and the modules it composes.

The public website is [semanticmesh.io](https://semanticmesh.io).
The [semantic-mesh organization](https://github.com/semantic-mesh) maintains the
content and website source in [this repository](https://github.com/semantic-mesh/semantic-mesh).
GitHub readers and the website share the same canonical content. Displayed
example YAML is rendered from its source file.

## Participate

Help shape the Customer Accounts Domain Contract: which business context is
needed at the boundaries, and which existing formats can provide it? Start with
the [first discussion questions](CONTRIBUTING.md#first-discussion).

You do not need to join the organization or be accepted as a contributor to
start a discussion. Sign in to GitHub to open an issue or comment.
To propose an edit, fork this repository and open a focused pull request against
`main`; maintainers review proposed changes before they are incorporated.
English is the language for all contributions.

See [contributing](CONTRIBUTING.md), [governance](GOVERNANCE.md) and the
[RFC process](rfcs/README.md). Original texts and graphics use
[CC BY 4.0; code and YAML use Apache-2.0](LICENSING.md). Contributions follow the
[DCO process](CONTRIBUTING.md#developer-certificate-of-origin); contributors retain
their copyright.

## Further information

- [Roadmap](ROADMAP.md)
- [Legal notice / Impressum](LEGAL.md)
- [Website development](website/README.md)
