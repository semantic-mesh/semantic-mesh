# Core contract definitions — review draft

Status: review draft — detailed maintainer review pending.

The proposed definitions and rules are available for discussion. Detailed
semantic review by the maintainer is pending. This document has not been
accepted as a Semantic Mesh specification or profile.

This document proposes the minimum concepts and rules for the first
Semantic Mesh profile. The exchange format, validation rules and
compatibility policy are under review.

It is not a certification or a claim that independent implementations
already interoperate. Publication version 0.1.0 labels the concept
publication that contains this draft. It is not a profile version and not
a provider revision.

Review follows the [RFC process](../../rfcs/README.md). Publishing this
file does not record acceptance. The
[Customer Accounts example](../examples/README.md) remains an exploratory
illustration. Where the example and this draft disagree, the disagreement
is an open review item, not a silent correction.

## Terms that stay distinct

| Term | Proposed meaning |
| --- | --- |
| Publication version | The state of the concept publication. |
| Specification or profile version | A future agreed set of model and exchange rules. None is issued in this draft. |
| Artifact identity and revision | The reproducible state of one provider artifact and the promises that state makes. |
| Consumer acceptance | The consumer's decision to accept that state against the consumer's own requirements. |

`r1` and `r2` below are local labels for one review case. They are not
public releases and not profile versions.

## What this draft defines

The parts below are definition layers for one profile. They are not a
decision to add seven new contract file types, a mapping language, or an
engine. Process, agent, data-product and outcome-measurement profiles, and
a broad business-object catalogue, are outside this minimum. The existing
examples of those modules remain additional exploration. A term the minimum
needs is still defined here.

For each part: a proposed meaning, the information a future profile would
record, relationships, responsibility, and at least one counterexample.
Required fields and cardinalities are proposals. The review decides them.

Exact identifier syntax, concrete serialization, extension rules, the
choice of a first API or event reference profile, and formal acceptance
and compatibility rules stay open. Example names do not adopt SemVer or a
URI convention.

## Shared artifact rules

**Meaning.** A shared artifact is an identified description whose revision
can be reproduced: the same revision presents the same promises. The
artifact names the profile it claims to follow, its review status, and the
other artifacts it references.

**Information to record (proposal).** A stable identity within the
publishing domain; a revision that can be reproduced; the profile the
artifact claims; a status such as draft or accepted once those states are
defined; and the identities of referenced artifacts. The website
publication version is recorded only as publication context.

**Relationships.** Artifacts refer to other artifacts by identity. A root
summary and a module may describe the same fact. One of them has to be the
authority, and the other a derived summary, so the two cannot drift apart.
Which copy is authoritative in the current example is an
[open review decision](#open-review-decisions).

**Responsibility.** The publishing domain is responsible for the promises
in an artifact it publishes. A consumer is responsible for accepting a
revision and for its own local interpretation.

**Counterexample.** The provider edits the declared check scope of a
revision that was identified as immutable, and keeps the same revision
identity. Readers cannot tell which promises that identity names.

## Domain manifest

**Meaning.** The domain manifest is the root description of one domain
boundary: the business area, its purpose, the role accountable for it, how
to reach that role, and references to the modules the domain publishes. The
manifest is the authority for that boundary statement. A summary that
repeats the manifest elsewhere is not a second authority.

**Information to record (proposal).** Domain identity; purpose; boundary;
accountable role; contact; references to modules that exist. Owner and
contact values in the example are illustrative reachability tokens.

**Relationships.** The manifest references modules. It does not become one
of the modules it references. A reference is not the same as containment.

**Responsibility.** The accountable role stands behind the boundary
statement. Publication of the manifest does not by itself validate the
modules.

**Counterexample.** A document titled as the manifest also lists "domain
manifest" as an inner module, so a reader cannot tell which text is the
root. Or a publication stamp is treated as proof that the manifest's
references resolve.

## Capability

**Definition.** A capability is the business offering one identified domain
undertakes to provide, with its preconditions, its inputs and the meaning
of its result, so that another party can refer to that offering without
taking over the domain's interior model.

Any other capability in the profile has to be referenceable by one identity
inside its domain. A concrete revision binds the offering's meaning,
including the check scope that revision declares. When that meaning
changes, the same immutable revision is not overwritten in place.

**Information to record (proposal).** Domain; capability identity unique in
that domain; revision; preconditions; inputs; result identity and meaning;
declared scope when the result depends on a check. A measurement reference
may point at an outcome measurement. That pointer is not itself the
business result, and this draft does not approve a measurement standard.

**Relationships.** A capability is exposed by one or more interactions. A
consumer dependency names a provider capability. Inputs and results refer
to terms defined in the profile package or otherwise resolvable.

**Responsibility.** The providing domain owns the capability and the
meaning of its result. The consumer owns any decision it takes after
reading that result.

**Counterexample.** Two different offerings in one domain share one
capability identity. Or a revision identifier stays the same after the
provider removes a check the revision previously promised.

## Interaction reference

**Meaning.** An interaction reference names the concrete operation or
message through which a capability is reached, and the result or format
that belongs to it. The interaction makes the offering accessible. It does
not replace the capability's statement of business meaning.

**Information to record (proposal).** Interaction identity; the capability
it exposes; the result it carries; a reference to an existing API or event
description when one is chosen. The choice of OpenAPI, AsyncAPI or another
reference profile is open. A reference is a pointer, not a claim that the
profile has been selected or that conformance has been shown.

**Relationships.** The interaction points at one capability and one result
definition. The capability remains the authority for what the offering
means. The interaction is the authority for which operation or message
exposes it, once that split is accepted. The current example uses
`requestKycCheck`, `kycRequested` and `kycCheckCompleted` for different
request and result roles. Which references carry input, result, or both is
an [open review decision](#open-review-decisions). Cardinality and transport
for those roles stay with the other open profile choices.

**Responsibility.** The providing domain owns the interaction it publishes.
Calling the interaction, and authorizing the call, are implementation
concerns. The reference does not grant that authorization.

**Counterexample.** An interaction document describes a payload shape and
is treated as the full meaning of the capability, including who may act on
the result.

## Consumer dependency and mapping

**Definition.** A consumer dependency is a directed relationship, owned by
the consumer, from one capability of the consumer to one capability of a
provider. It names the provider promises the consumer requires, the
provider revision the consumer accepts, and the consumer's local
interpretation of the result. Meeting the dependency does not transfer the
consumer's business decision to the provider.

Other dependencies have to state those four things for their own provider
and consumer. An unchanged payload structure is not acceptance of a new
provider revision, and it is not proof that the consumer's required
promises are still present.

**Information to record (proposal).** Consumer domain and capability;
provider domain and capability; the promises the consumer requires; the
accepted provider revision, by the revision rule the profile will adopt;
the local result identity, its owner, and the meaning the consumer gives
it. The website publication version is not that accepted revision.

**Relationships.** The dependency refers to the provider capability and to
the consumer's local terms. The mapping is part of the dependency: it
shows how provider facts are read in the consumer's language. It is not a
general mapping language and not an engine.

**Responsibility.** The consumer owns the dependency, the acceptance
decision and the local interpretation. The provider owns the promises in
each revision it publishes. The consumer owns its requirements and the
revisions it accepts. Changes to the consumer's requirements must be
explicit.

**Counterexample.** The consumer keeps a dependency it previously accepted,
the provider publishes a new revision that drops a required check, and the
payload schema is unchanged. Treating the dependency as still satisfied
confuses a structurally valid document with a met requirement. Recording
only "accepted" while the promise is still missing does not restore the
promise.

## Result and term definitions

**Meaning.** A result definition states the result's identity, the
vocabulary of its statuses, the scope of the check or work it reports, the
identifiers used to correlate it, and which domain owns that meaning.
Terms used by a capability, an input or a result are part of the same
package or are resolvable from it.

**Information to record (proposal).** Result identity; owner; meaning;
allowed statuses; declared scope; correlation identifiers sufficient to
distinguish the business occasions the profile cares about. For the
example pass, an application, a check request and a check result have to
be distinguishable. An applicant identifier alone is not enough when one
applicant has several applications or repeated checks. The identifier
syntax that does distinguish them is open.

**Relationships.** The provider result and the consumer's local
interpretation are different terms even when they reuse the same status
words. A local interpretation has one responsible consumer.

**Responsibility.** The provider owns the provider result. The consumer
owns the local interpretation and any business decision that follows.

**Counterexample.** The status `verified` is read as "the account was
opened", or the same three status words are treated as if identical
spelling were the consumer's explained interpretation.

A proposed vocabulary for one review case, not a decision for the example
files:

- `verified` means every check required by the declared scope finished
  with a positive conclusion.
- `rejected` means at least one required check finished with a negative
  conclusion.
- `inconclusive` means no required check finished with a negative
  conclusion, and at least one required check could not be concluded.

`rejected` and `inconclusive` are valid business results inside that
vocabulary. They are not structural errors. None of the three statuses
opens an account or grants runtime permission.

## Conformance requirements

**Meaning.** A future profile has to make three questions checkable
separately: whether an artifact's structure and value ranges hold; whether
its references resolve; and whether a consumer dependency is met, including
acceptance of a revision and presence of the promises the consumer
requires.

**Information to record (proposal).** The structural rules; the reference
rules; the dependency rules; and examples of positive and negative cases.
This draft's table is that example set. It is not a test report.

**Relationships.** A schema can check structure. It does not by itself
resolve an arbitrary capability identity or decide consumer acceptance. A
schema `$ref` is not a universal resolver for those identities. An optional
module does not excuse a reference that does not resolve: a reference that
is present has to resolve, or the artifact fails the reference question.

**Responsibility.** The profile's later checker compares identified,
declared requirements with identified, declared promises. The providing
domain is responsible for the promises it declares. The consumer is
responsible for the requirements and the acceptance it declares. The
checker does not prove that a real-world check was performed, that the
evidence is true, or that two pieces of free text mean the same thing.

**Counterexample.** A document passes a structural schema, cites a
capability that is not in the package and cannot be resolved, and is
reported as conformant. Or a dependency is reported as met because the
payload schema matched, although a required promise is absent.

## Proposed rules for review

These are the rules this draft asks the review to test. They are not in
force.

1. A capability is uniquely referenceable within an identified domain.
2. A concrete revision binds the offering's meaning, including its
   declared check scope, so that the revision can be reproduced. A change
   to that meaning does not keep the same immutable revision identity.
3. The consumer dependency names the provider, the capability, the
   promises the consumer requires, and the accepted revision. A new
   provider revision is not accepted merely because the payload structure
   is unchanged.
4. A local interpretation has a responsible consumer. The provider result
   and the consumer's business decision remain separate.
5. Referenced terms, inputs and results are in the small check package or
   are unambiguously resolvable. A module being optional does not make a
   broken reference valid.
6. For the example pass, the correlation of an application, a check
   request and a check result is explicit. An applicant identifier alone
   does not distinguish several applications or repeated checks.

An unknown or new provider revision, a revision the consumer has not
accepted, and a provider artifact that fails a requirement the consumer
declared are three different findings. A provider artifact can be valid
and still be insufficient for a particular consumer.

## Open review decisions

The current example leaves the following decisions open. This draft does
not invent an exception, an object model, or an approval rule to close
them. The example stays exploratory at each point.

| Observation in the current example | Question for review |
| --- | --- |
| `openRetailAccount` requires `kycCheckResult` with `required: true`. The retail-account data product speaks of correlation "when KYC was required". | Is KYC always required in this example, or is there an explicitly defined exception? |
| `retailAccountApplicant` is described as a person or a legal entity, and it also carries application and account-opening states. | Which object is the applicant, which object is the application or onboarding case, and which object owns the states? |
| `human_control_points` allows confirmation by an authorized system as well as by a person. | Is a human decision mandatory, or is the control point any authorized decision of Customer Accounts? |
| Provider and consumer use the same three status values, `verified`, `rejected` and `inconclusive`. | Which local meaning and which local consequence does Customer Accounts own? Identical values are not that explanation. |
| The root manifests repeat declarations that also appear in the modules. | Which source is authoritative, and which statements are derived summaries? |
| `applicant_ref` is used to correlate a KYC result with an application. | How are several applications, and repeated check attempts for the same applicant, distinguished? |
| The interaction definition refers to a carried result, while `requestKycCheck`, `kycRequested` and `kycCheckCompleted` serve different request and result roles. | Which interaction references carry input, result, or both, and how should their roles and directions be represented in the first profile? |

## Illustrative conformance case

This fictional case is a proposal for later conformance cases. It is not a
report of a check that has been run, and it is not a statement of
regulatory KYC completeness.

Identity offers `verifyCustomerIdentity`. Illustrative revision `r1` binds
two explicitly defined check promises:

- `identity.documentAuthenticityCheck`: Identity's check that the identity
  document presented for the request is authentic under the method this
  revision declares.
- `identity.applicantDocumentMatchCheck`: Identity's check that the
  document identifies the applicant named on the request.

The names are not the whole meaning. The sentences are.

Customer Accounts requires both promises before it will treat
`kycCheckCompleted` as sufficient check evidence for its own decision
process. The account decision stays with Customer Accounts even when both
promises are present and the status is `verified`.

`kycCheckCompleted` may carry `verified`, `rejected` or `inconclusive`,
with the meanings in [Result and term definitions](#result-and-term-definitions).

Illustrative revision `r2` removes `identity.applicantDocumentMatchCheck`.
The payload schema and the three status values stay the same. An immutable
revision can bind its scope completely; a separate scope version is not
assumed.

Expected reading under the proposed rules:

- The `r2` artifact can still be structurally valid.
- The existing consumer requirement is not met, because the second promise
  is absent.
- `r2` is also a new revision that the consumer has not accepted.
- Those are two findings. One acceptance flag does not remove the missing
  promise.

The dependency can be satisfied by restoring the provider promise,
explicitly revising the consumer requirement, or obtaining the required
evidence through another suitable dependency. Any alternative dependency
must be explicitly reflected in the consumer's dependency model. The
resulting requirements must be met and the relevant provider revisions
accepted.

| Case | Expected classification in the proposed profile |
| --- | --- |
| Valid contract, accepted revision, required scope present | The declared dependency is met. That does not decide whether an account is opened. |
| Result `rejected` or `inconclusive` within the defined vocabulary | A valid business result, to be handled locally. |
| Required information missing, or an unknown status value | A structure or value-range error. |
| Referenced capability missing | An unresolvable reference. |
| New provider revision, scope sufficient, acceptance missing | Review, or a new acceptance, is required. |
| Provider revision formally valid, a required check promise missing | The consumer dependency is not met. |

## Representations this profile does not require yet

A small explicit model of terms and relationships is part of this core.
RDF, OWL, JSON-LD, SHACL and a graph database are not required for this
round. A later profile can justify one of those representations.

A concrete exchange profile may choose JSON-compatible YAML or JSON, with
structural checks. Technology neutrality leaves the profile free of a
runtime mandate. It still requires the chosen representation to be visible
and justified. That choice is open in this draft.

No validator, registry, runtime, or ontology infrastructure is part of
this proposal. The tables are review material. The checks that build the
website are not a contract conformance suite.
