# Semantic Mesh

**Autonomy within domains. Explicit meaning at their boundaries.**

Semantic Mesh is a domain-driven approach to semantically federated
enterprise architecture. Domains remain autonomous inside their bounded
context. At the boundary, a Domain Contract makes meaning explicit so
people, software and AI can work across domains without a single
enterprise-wide domain model or technology stack.

This initiative is in its founding stage. The public concept is a draft;
a released contract specification and conformance implementation do not
yet exist.

**Publication version:** concept draft. This labels the public concept. It
is not a Git commit and not a contract compatibility version.

![A single bounded context as a rounded rectangle, with a dark purpose at the core and owner, contact, outcomes and KPIs, capabilities, and interactions as ports on the boundary.](architecture/bounded-context.svg)

## What contracts at the boundary enable

A Domain Contract at the boundary gives people, software and AI the same
explicit context: who owns the domain, how to reach it, what it aims to
achieve, what it can do, and how others interact with it.

That context makes ownership visible, so handoffs need not reopen
ownership debates. A domain can register an empty contract and fill the
ports as meaning is agreed. Existing systems stay inside the domain; an
adapter at the boundary exposes the contracted meaning without replacing
the interior.

## Example: Customer Accounts

This fictional, unpublished sketch shows a lean Domain Contract for a
Customer Accounts domain. Opening a retail account is a capability of that
domain, not the domain's name. Owner and contact are identifiers only;
this page does not include person, enterprise or channel YAML. Field names
are not a released schema.

The time-to-open outcome is event-driven: it starts at `applicationSubmitted`
and ends at `accountOpened`. Its metric and data can be exchanged through
[Apache Ossie (incubating)](https://ossie.apache.org/). Ossie is that
exchange layer; it is not the Domain Contract.

[Fictional unpublished Customer Accounts example](contracts/examples/customer-accounts.yaml)

A household insurance collaboration example remains on the
[architecture](architecture/README.md#example-household-insurance-claims)
page.

## Explore Semantic Mesh

- [Architecture](architecture/README.md): the problem, the proposal and the household insurance example.
- [Principles](principles/README.md): seven principles guiding Semantic Mesh.
- [Contracts](contracts/README.md): the current model and publication status.

The public website is [semanticmesh.io](https://semanticmesh.io).
The [semantic-mesh organization](https://github.com/semantic-mesh) maintains the
content and website source in [this repository](https://github.com/semantic-mesh/semantic-mesh).
GitHub readers and the website share the same canonical content. Displayed
example YAML is rendered from its source file; it is not a released schema.

## Participate

Help shape the first minimal Domain Contract example around household insurance
claims: which business context is needed at the boundaries, and which existing
formats can provide it? Start with the
[first discussion questions](CONTRIBUTING.md#first-discussion).
The longer-term goal is a collaboratively developed open specification; Semantic
Mesh is not an adopted standard.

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
