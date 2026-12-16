# Semantic Mesh

**Business context across domain boundaries.**

**Status:** Concept proposal · Publication 0.1.0 · Seeking contributors

Semantic Mesh is an open initiative to define technology-neutral domain
contracts. These contracts describe what a domain offers, what its results
mean and what other domains depend on. They connect this business context
to existing API, event and data specifications.

- [Review the example](contracts/examples/README.md)
- [Discuss participation](CONTRIBUTING.md#join-as-an-organisation)

**Published:** concept, principles, exploratory examples and a core-definition review draft.

**Next:** review and completion of the core contract definitions.

![A bounded context with its purpose at the centre. Owner and contact are responsibility ports. Outcomes, capabilities and interactions are separate published business interfaces.](architecture/bounded-context.svg)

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
<li id="fn-integrations">MuleSoft's <a href="https://www.deloittedigital.com/content/dam/digital/us/documents/alliances/alliance-20240219-mulesoft-connectivity-benchmark-report.pdf">2024 Connectivity Benchmark</a> surveyed 1,050 IT leaders. It estimated that IT teams spent 37% of their time designing, building and testing new custom integrations.</li>
</ol>

These studies describe integration and documentation workload.
A pilot would measure the effect of reusing domain context in existing tools.

Domains maintain the business context that other teams need to use
their capabilities. Agreed adapters could reuse that description in
existing catalogues and integration tools. A first pilot would test
which entries can be reused and what work remains for mapping,
review and maintenance.

### One meaning at the handoff

The domain states meaning once at the boundary. A Domain Contract gives
people, software and AI explicit context: who owns the domain, how to
reach it, what it can do, the visible outcomes it delivers, and how
others interact with it. Provider and consumer may pursue different
goals; they agree how an exchanged result is interpreted and which party
owns the next decision. Those mappings keep differences visible and give
a basis for reviewing change.

### AI-ready operations

A Domain Contract can make a capability, its input, its result and the
responsible party findable. An implementation decides registration,
update, invocation, access and execution. Permission for an agent to act
comes from that implementation's authorization. Business events and
runtime actions remain in the systems that execute them. An agent at the
boundary is described with a purpose, allowed actions and a point of
authorized control.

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
outcomes and interactions at the boundary. New work starts with a
responsible domain and a mandate, covering short innovation probes and
long-running lines of work.

### Time to outcome

A domain can publish an early description for review as soon as the
boundary is named. The contract supplies the description; the
implementation decides registration, build and publication of a data
product or an AI agent. The proposed lifecycle distinguishes that draft
from a validated release on which consumers can depend. Ports complete
as meaning is agreed, and content grows with the work. Required fields,
approval rules and compatibility checks will be defined with the first
shared profile.

## Example: Customer Accounts

Customer Accounts publishes a Domain Contract for retail current accounts.
`openRetailAccount` is the capability. Customer Accounts owns the
account-opening decision. Time to open measures the elapsed time from
`applicationSubmitted` to `accountOpened` for applications that result in
an opened account. Rejected, cancelled and incomplete applications need
separate measurement rules. Outcome KPIs are a candidate exchange with
[Apache Ossie (incubating)](https://ossie.apache.org/); the mapping is
part of the next shared-profile work.

[Customer Accounts Domain Contract](contracts/examples/customer-accounts.yaml)

The collaboration with Identity, including the worked dependency and the
open review items, is on the
[Customer Accounts example](contracts/examples/README.md).

## Roadmap

### 1. Core contract definitions

**Current focus**

Define and review the minimum shared contract model: identity and
revisions, domain ownership, capabilities and results, interactions,
and consumer dependencies. Complete a small exchange profile with
positive and negative conformance cases.

### 2. Independent demonstration

**Planned after the core contract review**

Use the reviewed contracts in a separate implementation project.
Demonstrate a provider change that affects a consumer even when the
message structure stays the same. The demonstration will use a named
version of the specification and make its own technology choices.

## Explore Semantic Mesh

- [Architecture](architecture/README.md): what a domain is, how domains talk, and the Domain Contract as root.
- [Example](contracts/examples/README.md): Customer Accounts and Identity at a retail-banking boundary.
- [Principles](principles/README.md): seven principles guiding Semantic Mesh.
- [Contracts](contracts/README.md): the Domain Contract and the modules it composes.

Public site: [semanticmesh.io](https://semanticmesh.io). Maintained by the
[semantic-mesh organization](https://github.com/semantic-mesh).

## Participate

### Help shape the contract standard

We invite organisations to contribute domain use cases, review contract
definitions and help define interoperability checks. A first joint review
would focus on one dependency: the provider's result, its meaning for the
consumer and the rules for reviewing change.

[Discuss a contribution](CONTRIBUTING.md#join-as-an-organisation)

<div class="invite-card">

Your organisation can help define the first profile.

</div>

### Contact

Azmir Abdi · Initiative founder

[contact@semanticmesh.io](mailto:contact@semanticmesh.io)

[Azmir Abdi on LinkedIn](https://www.linkedin.com/in/azmir-abdi/)

See [Participate](CONTRIBUTING.md) for the full invitation,
[governance](GOVERNANCE.md) and the [RFC process](rfcs/README.md).

## Further information

- [Legal notice / Impressum](LEGAL.md)
