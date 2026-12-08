# Contributing

## Start with a conversation

Bring a use case, counterexample or concrete improvement through a
[GitHub issue](https://github.com/semantic-mesh/semantic-mesh/issues).
No organization membership or contributor admission is required. Sign in to
GitHub to open an issue or comment; repository write access is not needed.

Read [Licensing](LICENSING.md) before submitting material: original prose and
graphics use CC BY 4.0; code, YAML and other technical artifacts use Apache-2.0.
Feedback, documentation and implementation contributions are welcome within the
project's reviewed scope.

## First discussion

The first collaborative goal is to describe the smallest useful Domain Contract
example for [household insurance claims](architecture/README.md#example-household-insurance-claims).
The purpose is to test what context is needed at domain boundaries and what can
be reused from existing formats, before agreeing YAML fields or compatibility
rules. A future open specification is a development goal, not an existing standard.

Choose a question to open a prefilled GitHub issue, or join an
[existing discussion](https://github.com/semantic-mesh/semantic-mesh/issues):

- [What minimum business context do the collaborating domains need?](https://github.com/semantic-mesh/semantic-mesh/issues/new?title=First%20example%3A%20minimum%20domain%20context&body=Which%20business%20meaning%2C%20responsibilities%2C%20outcomes%20and%20dependencies%20must%20be%20explicit%20in%20the%20household%20insurance%20claims%20example%3F)
- [Which existing specifications can we reference instead of duplicating?](https://github.com/semantic-mesh/semantic-mesh/issues/new?title=First%20example%3A%20reuse%20existing%20specifications&body=Which%20parts%20of%20the%20household%20insurance%20claims%20example%20can%20reference%20existing%20specifications%2C%20and%20what%20domain%20context%20is%20still%20missing%3F)
- [Which ambiguity or change would break the handoff?](https://github.com/semantic-mesh/semantic-mesh/issues/new?title=First%20example%3A%20meaning%20at%20the%20handoff&body=Where%20could%20the%20collaborating%20domains%20or%20an%20AI%20agent%20misinterpret%20a%20result%20in%20the%20household%20insurance%20claims%20example%3F%20Describe%20a%20concrete%20counterexample%20or%20change.)

Keep these initial discussions focused on feedback and requirements. Do not post
confidential examples or material you are not entitled to share publicly.

## Language

Use English for all repository content, documentation, examples, code comments,
commit messages, issues and pull requests. Translate source material from other
languages faithfully and identify it as a translation.

## Propose a change

Start with a concrete problem, use case or counterexample. Small documentation
fixes can go directly to a pull request. For changes to core concepts, governance
or the future contract format, discuss an issue and use the [RFC process](rfcs/README.md).

1. Read [Licensing](LICENSING.md) and the DCO process below.
2. Fork the repository and create a descriptive branch from `main`.
3. Make a focused change. Explain the problem, expected outcome and limitations.
4. Check relative links, terminology and any affected examples or build commands.
5. Sign off each new contribution commit under the DCO policy below, then open
   the pull request describing the change and how you checked it.

## Contribution rights

By submitting a contribution for inclusion, you retain your copyright and license
your contribution under the license applicable to the affected material. You
confirm that you have the right to do so, including any employer authorization
required. No copyright assignment is required. The licenses of incorporated
third-party material and its attribution must be respected.

## Developer Certificate of Origin

New contribution commits must carry a sign-off certifying the
[Developer Certificate of Origin 1.1](DCO). Read the complete DCO before signing.
The DCO certifies that you have the right to submit the contribution under its
applicable license. It is not a copyright assignment or a replacement for the
project's licenses.

Use the name and email address associated with your contribution:

```sh
git commit -s
```

This adds a `Signed-off-by: Name <email>` trailer to the commit message. A DCO
sign-off is not a cryptographic commit signature. Your sign-off, commit metadata
and contribution are public and remain in the project history; choose an email
address you are willing to publish.

Maintainers check sign-offs during review. No automated DCO enforcement or branch
protection is implied by these instructions. This requirement applies to new
contribution commits created after this policy was introduced. Existing history
is not rewritten or treated as already certified.
Opening an issue, asking a question or joining a discussion does not require a
DCO sign-off or admission as a contributor.

Only submit material you are entitled to share publicly. Use fictional examples.
Do not include internal documents, customer information, credentials or personal
data. AI-assisted contributions are welcome; the contributor remains responsible
for accuracy, source rights and verification. Explain substantial AI assistance
when it helps reviewers understand how the contribution was produced.

Maintainers review proposed changes and record substantive decisions in issues,
pull requests or RFCs. Opening an issue or pull request does not grant write or
merge access to the repository.
Disagreement with a proposal is welcome; explain the consequence and an alternative.
