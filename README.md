# Semantic Mesh

**Autonomy within domains. Explicit meaning at their boundaries.**

**Publication version 0.1.0**

Semantic Mesh is a domain-driven approach to semantically federated
enterprise architecture. Domains remain autonomous inside their bounded
context. At the boundary, a Domain Contract makes meaning explicit so
people, software and AI can work across domains without a single
enterprise-wide domain model or technology stack.

![A single bounded context as a rounded rectangle, with a dark purpose at the core and owner, contact, outcomes and KPIs, capabilities, and interactions as ports on the boundary.](architecture/bounded-context.svg)

## What contracts at the boundary enable

<table class="benefit-grid">
  <tr>
    <td class="benefit-lead"><a href="#business-in-the-lead"><strong>Business in the lead</strong></a></td>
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

Domains work on substance: purpose, outcomes, capabilities and the
meaning they hand to others. The Domain Contract is a runnable artifact.
The platform carries registration, infrastructure and follow-on
bureaucracy so the domain states meaning once.<sup><a href="#fn-ea">1</a></sup>
<sup><a href="#fn-itam">2</a></sup> <sup><a href="#fn-integrations">3</a></sup>

<ol class="benefit-notes">
<li id="fn-ea">In a 2013 survey of 123 enterprise-architecture practitioners, 67% regarded information collection as very time-consuming (Hauder, Farwick and colleagues, <a href="https://doi.org/10.1109/HICSS.2013.200">HICSS 2013</a>). A related survey of 140 practitioners reported 62% (Roth, Hauder, Farwick and colleagues, <a href="https://aisel.aisnet.org/wi2013/58">Wirtschaftsinformatik 2013</a>).</li>
<li id="fn-itam">Flexera's <a href="https://info.flexera.com/ITAM-REPORT-State-of-IT-Asset-Management">2026 State of ITAM</a> survey reported an 8% allocation of ITAM software-responsibility time for connecting asset data to CMDBs, not 8% of enterprise IT time. Licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</li>
<li id="fn-integrations">MuleSoft's <a href="https://www.deloittedigital.com/content/dam/digital/us/documents/alliances/alliance-20240219-mulesoft-connectivity-benchmark-report.pdf">2024 Connectivity Benchmark</a> estimated that IT teams spent 37% of their time designing, building and testing new custom integrations. That figure is context for a broader labour category. Semantic Mesh addresses an unmeasured administrative subset, not those integrations.</li>
</ol>

### One meaning at the handoff

A Domain Contract at the boundary gives people, software and AI the same
explicit context: who owns the domain, how to reach it, what it aims to
achieve, what it can do, and how others interact with it. Others
understand the same purpose, the same outcome and the same accountability
at the handoff. Contract-first, Domain Contracts yield a
contract-driven semantic layer for the whole enterprise; that layer is
how the shared meaning is carried.

### AI-ready operations

Contract events fire integration pipelines that register and govern data
products, including KPIs, APIs as interactions, and capabilities in the
tools the enterprise already runs: enterprise architecture management,
data-product platforms and agent registries. The enterprise reacts to
business events that are already semantically described and usable in AI
use cases, instead of reconciling catalogues afterwards. An agent at the
boundary is a published capability with a purpose, allowed actions and
human control.

### Composable enterprise

The same contract supports in-house implementation in existing
software-engineering processes, integration of standard software, or
both. Existing systems stay inside the domain; an adapter at the
boundary exposes the contracted meaning.

### Clear accountability

Ownership is visible at the handoff. The domain that publishes the
contract is the owner others can reach: it stands behind the purpose,
outcomes and interactions at the boundary.

### Time to outcome

A domain can register a contract as soon as the boundary is named. The
contract is valid from registration. Ports complete as meaning is
agreed, and content grows with the work.

## Example: Customer Accounts

Customer Accounts publishes a Domain Contract for retail current accounts.
`openRetailAccount` opens the account. Time to open is event-driven: it
starts at `applicationSubmitted` and ends at `accountOpened`. Outcome
metrics are exchanged with [Apache Ossie (incubating)](https://ossie.apache.org/).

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
