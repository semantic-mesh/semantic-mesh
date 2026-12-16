# Participate

Semantic Mesh is an open initiative. Domain owners, enterprise architects and
platform vendors are invited to help define the first shared profile.

<a id="first-discussion"></a>

## Review the concept

Help review the first domain handoff. Contribute a use case, a counterexample or
a precise ambiguity in the
[Customer Accounts example](contracts/examples/README.md).

Open a question as a
[GitHub issue](https://github.com/semantic-mesh/semantic-mesh/issues), or join an
[existing discussion](https://github.com/semantic-mesh/semantic-mesh/issues):

- [What minimum business context do the collaborating domains need?](https://github.com/semantic-mesh/semantic-mesh/issues/new?title=First%20example%3A%20minimum%20domain%20context&body=Which%20business%20meaning%2C%20responsibilities%2C%20outcomes%20and%20dependencies%20must%20be%20explicit%20in%20the%20Customer%20Accounts%20example%3F)
- [Which existing specifications can we reference instead of duplicating?](https://github.com/semantic-mesh/semantic-mesh/issues/new?title=First%20example%3A%20reuse%20existing%20specifications&body=Which%20parts%20of%20the%20Customer%20Accounts%20example%20can%20reference%20existing%20specifications%2C%20and%20what%20domain%20context%20is%20still%20missing%3F)
- [Which ambiguity or change would break the handoff?](https://github.com/semantic-mesh/semantic-mesh/issues/new?title=First%20example%3A%20meaning%20at%20the%20handoff&body=Where%20could%20Customer%20Accounts%2C%20Identity%20or%20an%20AI%20agent%20misinterpret%20a%20result%20at%20the%20KYC%20handoff%3F%20Describe%20a%20concrete%20counterexample%20or%20change.)

Keep early discussion focused on feedback and requirements. Share only material
you are entitled to publish; prefer fictional examples.

## Join as an organisation

We invite organisations to contribute domain use cases, review contract
definitions and help define interoperability checks.

A first joint review would cover one domain dependency, the meaning
of its result and a change scenario. The output would be a reviewed
example and the open decisions for the first profile.

See the [roadmap](README.md#roadmap) for the next milestones.

## Contact

Azmir Abdi · Initiative founder

[contact@semanticmesh.io](mailto:contact@semanticmesh.io)

[Azmir Abdi on LinkedIn](https://www.linkedin.com/in/azmir-abdi/)

Write to the project address to discuss a contribution, or take part in the
public technical discussion on GitHub.

## Contribute technically

English is the language for issues, pull requests and repository content.

1. Read [Licensing](LICENSING.md): original prose and graphics use CC BY 4.0;
   code, YAML and other technical artifacts use Apache-2.0.
2. For changes to principles, public contract semantics, compatibility,
   licensing or governance, use the [RFC process](rfcs/README.md).
3. Fork the repository, create a focused branch from `main`, and open a pull
   request that states the problem, expected outcome and how you checked the
   change.
4. Sign off each new contribution commit under the Developer Certificate of
   Origin 1.1 (`git commit -s`). Maintainers verify sign-offs during pull-request
   review. The [DCO](DCO) text and the notes below explain the public record a
   submission creates.

Opening an issue or joining a discussion does not require a DCO sign-off.

Website local development instructions live in
[website/README.md](website/README.md).

### Authorship and responsibility

Semantic Mesh is a human-led initiative. Contributors are responsible for
the material they submit. Maintainers are responsible for publication
decisions and for recording the review and acceptance of proposals.
Drafts are identified by their current review status.

### Developer Certificate of Origin

New contribution commits must carry a sign-off certifying the
[Developer Certificate of Origin 1.1](DCO). Use the name and email address
associated with your contribution:

```sh
git commit -s
```

This adds a `Signed-off-by: Name <email>` trailer. A DCO sign-off is not a
cryptographic commit signature. Your sign-off, commit metadata and contribution
are public and remain in the project history.

By submitting a contribution for inclusion, you retain your copyright and license
the contribution under the license applicable to the affected material. Confirm
that you have the right to do so. No copyright assignment is required.

## About this initiative

Semantic Mesh is in its founding phase. Azmir Abdi maintains the initial
publication. Substantive proposals are reviewed through public RFCs, with
decisions and objections recorded. Additional maintainers are appointed through
the published [governance](GOVERNANCE.md) process.
