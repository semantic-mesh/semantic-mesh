# RFC: Principle 6 — contracts describe requirements; implementations apply them

- Status: Draft
- Author: Azmir Abdi
- Discussion: Not yet opened
- Review opened: Not opened. The comment period has not started.
- Decision date: Open

This draft asks for a public review of the Principle 6 wording already
published in pull request
[#13](https://github.com/semantic-mesh/semantic-mesh/pull/13). It has no RFC
number. Adding this file does not open review and does not start the comment
period in [governance](../GOVERNANCE.md). The maintainer opens that review
through the project process. The published wording stands until a decision
on this draft says otherwise.

## Problem and concrete use case

Principle 6 is a principle definition. Governance requires an RFC, and at
least seven calendar days for comments, before a change to a principle is
accepted. Pull request #13 describes its Principle 6 edit as a meaning
change. The pull request was opened at 2026-12-16T14:01:54Z and merged at
2026-12-16T14:14:04Z, about twelve minutes later. The repository at that
merge contained no RFC for this wording and no record that the seven-day
comment period had been opened.

The merge commit is
[`dc91277aab135e166b2d92f7586d738712913782`](https://github.com/semantic-mesh/semantic-mesh/commit/dc91277aab135e166b2d92f7586d738712913782).
Its parent, which held the previous wording, is
[`b1a520bb12ddcdf897c368d01ee53243d7d20b02`](https://github.com/semantic-mesh/semantic-mesh/commit/b1a520bb12ddcdf897c368d01ee53243d7d20b02).

Previous definition, in the parent commit:

> Shared requirements are agreed through federated governance. Existing platform
> capabilities use Domain Contracts to automate the application of shared
> requirements and repeatable integration and provisioning tasks wherever possible.

Published definition, in the merge commit and on `main` when this draft was
added:

> Shared requirements are agreed through federated governance. A Domain Contract
> states those requirements so existing platform capabilities can apply them to
> repeatable integration and provisioning tasks where an implementation supports
> the work.

The explanation changed in the same commit. The previous explanation said
that platform capabilities carry out the supported operations. The published
explanation says that permission to execute is granted by the implementation's
authorization. The full diff is the commit above.

The concrete case is a reader who has to tell four things apart: the
requirements a Domain Contract states, the platform support an implementation
actually provides, execution of a task, and authorization to execute it.

## Proposal and scope

Review the published Principle 6 wording. The meaning this draft asks the
review to test is:

Federated governance agrees shared requirements. A Domain Contract describes
them. Registration, integration and provisioning tasks can be automated where
a concrete implementation supports that work.

The contract states requirements. It does not by itself register a service,
run an integration, provision infrastructure, or authorize execution. An
implementation can apply the description to those tasks when that
implementation supports them. Permission to execute remains with that
implementation's authorization.

This draft is limited to the Principle 6 change published in pull request
#13. It does not open a new review of every compatibility rule. It does not
change the principle text. A decision to revise the wording further would be
recorded as the outcome of this review, or by a later RFC if the review
chooses that path.

The [core-definition review draft](../contracts/definitions/core-draft.md)
is a related discussion of descriptions, acceptance and implementation
concerns for the first profile. This RFC does not copy that draft and does
not treat it as an accepted profile.

## Alternatives and tradeoffs

1. Accept the published definition and explanation after the comment period,
   and record that decision here. Readers then have an explicit public
   confirmation of the wording that is already on `main`.
2. Restore the previous definition, in which existing platform capabilities
   use Domain Contracts to automate shared requirements wherever possible.
   That wording is shorter, and it can be read as a claim that automation
   follows from the contract itself.
3. Replace the published wording with a further revision. The revision would
   still have to keep the contract, the implementation, execution and
   authorization as separate statements, unless the review deliberately
   chooses a different meaning and records it.

Leaving the published text in place without a recorded review leaves the
governance requirement for this meaning change without a public comment
record.

## Compatibility and migration

The change under review is wording of a principle, not a contract schema
and not a profile version. Publication version 0.1.0 is unchanged. No
provider revision, certification or interoperability claim follows from
accepting or rejecting this draft. Example YAML is outside this scope.

If the review restores or further revises the wording, the principle text
in `principles/README.md` is the only publication change required by that
decision. Existing illustrative examples do not need a migration for this
wording review.

## Governance, access and publication implications

Governance already requires an RFC and at least seven calendar days for
comments on a substantive principle change. That period starts when review
of this draft is opened under the project process. The earlier merge does
not start it, and neither does the presence of this file.

During the founding phase, a maintainer may merge their own reviewed pull
request after recording checks. This draft does not reopen that practice.
It asks for the missing public review of this principle wording.

Acceptance would record a decision and any unresolved objections. It would
not appoint a reviewer in advance, and it would not show that a comment
period has already elapsed.

## Validation and acceptance criteria

Accept a decision on this draft only when all of the following are true:

- The comment period was opened explicitly, and at least seven calendar days
  were available for comments before acceptance.
- The decision states whether the published wording stands, the previous
  wording returns, or a recorded revision replaces it.
- The wording that remains still separates the contract's description of
  shared requirements from implementation support, execution and
  authorization.
- Comments and unresolved objections are recorded in this file before the
  decision is merged.
- The decision does not issue a profile version, a certification, or a claim
  of confirmed interoperability.

## Open questions

- Does the published definition express the meaning in
  [Proposal and scope](#proposal-and-scope)?
- Does the published explanation correctly place execution permission with
  the implementation's authorization?
- Which alternative should the decision adopt: confirm the published text,
  restore the previous definition, or record a further revision?
- Does any comment require a follow-up RFC rather than a wording edit in
  this review?

## Decision and rationale

Open. No decision has been made. No comment period has been opened.

## Implementation and follow-up

No principle edit is part of publishing this draft. The wording on `main`
stays as published until a decision says otherwise.

The maintainer can open the review with an issue or a pull request that
points at this file, names the date review opens, and then leaves at least
seven calendar days for comments. After that period, record the outcome in
the sections above.
