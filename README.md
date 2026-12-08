# Semantic Mesh

**Autonomy within domains. Explicit meaning at their boundaries.**

Semantic Mesh is an emerging, domain-driven approach to a semantically federated
enterprise architecture. Versioned Domain Contracts describe what autonomous
business domains mean, own, offer, require and guarantee. They provide the business
context for people, software and AI to work across domain boundaries. The aim is
to connect domain capabilities into business value streams and make data and AI
integral to how the enterprise operates, without imposing a single enterprise-wide
domain model or technology stack.

This initiative is in its founding stage. The reference model is a draft; a
released contract specification and conformance implementation do not yet exist.

[Help shape the first Domain Contract example](CONTRIBUTING.md#first-discussion).

## Why now

As AI becomes part of business workflows, explicit business meaning,
responsibilities and dependencies become increasingly important. Semantic Mesh
explores how autonomous domains can provide that context through reusable
contracts, helping people, software and AI work across an increasingly fragmented
IT landscape.

## Example: household insurance claims

Consider a fictional Household Claims domain. It aims to settle covered claims
correctly and promptly, measures settlement time, and relies on Policy for coverage
information and Payments for payouts. Domain Contracts make the business meaning
and responsibilities at these boundaries explicit.
[Follow the example](architecture/README.md#example-household-insurance-claims).

![Household Claims, Policy and Payments collaborate across domain boundaries through contracts.](architecture/household-claims.svg)

## Explore Semantic Mesh

- [Architecture](architecture/README.md): the problem, the proposal and the household insurance example.
- [Principles](principles/README.md): seven principles guiding Semantic Mesh.
- [Contracts](contracts/README.md): the current model and publication status.

The public website is being prepared for [semanticmesh.io](https://semanticmesh.io).
The [semantic-mesh organization](https://github.com/semantic-mesh) maintains the
content and website source in [this repository](https://github.com/semantic-mesh/semantic-mesh).
GitHub readers and the website share the same canonical content. Reviewed contract
definitions and examples will be published as separate YAML files.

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
