# Example: Customer Accounts

Publication version 0.1.0.

This fictional banking example illustrates the context two domains need to
exchange. The YAML is exploratory. The next review will define the capability
reference, result meaning and change rules that connect the two descriptions.

Customer Accounts publishes a Domain Contract for retail current accounts.
Opening an account depends on Identity, which owns customer identity and KYC.
Each domain keeps its own ubiquitous language. Semantic Mesh sits at the
handoff between them.

![Customer Accounts sends requestKycCheck to Identity. Identity returns kycCheckCompleted, which may be verified, rejected or inconclusive. Customer Accounts interprets that evidence as kycCheckResult, makes a local account decision, and publishes accountOpened only when that decision opens the account.](customer-accounts.svg)

Identity publishes `kycCheckCompleted` with the statuses `verified`, `rejected` and `inconclusive`. Customer Accounts asks for that check, reads the evidence as `kycCheckResult`, and then makes a local account decision. `accountOpened` follows only when that decision opens the account. Other outcomes stay with Customer Accounts. The figure shows a consumer dependency on Identity.

## The story

A customer applies for a retail current account. Customer Accounts owns
the `openRetailAccount` capability and the account-opening decision.
Time to open measures the elapsed time from `applicationSubmitted` to
`accountOpened` for applications that result in an opened account.
Rejected, cancelled and incomplete applications need separate measurement
rules. Outcome KPIs are a candidate exchange with
[Apache Ossie (incubating)](https://ossie.apache.org/); the mapping is
part of the next shared-profile work.

Before the account is opened, Customer Accounts needs a KYC result from
Identity. Identity owns the `verifyCustomerIdentity` capability. Time to
complete KYC check measures the elapsed time from `kycRequested` to
`kycCheckCompleted`. A completed check includes `rejected` and `inconclusive`.
The measurement records time to completion; successful verification is a
separate question. Treatment of open or abandoned checks remains an explicit
question for a later measurement profile.

Customer Accounts owns the definition of Time to open; Identity owns the
definition of Time to complete KYC check. Each domain can publish observations
for its metric through a data product described by its Data Contract. The
example currently describes the source events and candidate measurements; the
reporting representation is part of the future measurement profile.

`kycCheckCompleted` is a result supplied by Identity. It can be `verified`,
`rejected` or `inconclusive`. None of those statuses opens an account or
grants runtime permission. In Customer Accounts that evidence is read as
`kycCheckResult`. `accountOpened` names the successful outcome of the
account decision Customer Accounts owns. It does not name the decision
procedure itself. An adapter at each boundary exposes the contracted
meaning from the systems inside the domain. An anti-corruption layer keeps
Identity's KYC language from becoming the interior language of Customer
Accounts.

An AI agent assisting with onboarding can use this context to identify the
relevant capability and its constraints. Invoking it still requires runtime
authorization and any required authorized decision. A change to what a KYC
result means must be visible to Customer Accounts, even when the payload
keeps the same structure.

## How the domains connect

Worked dependency example.

- Customer Accounts is the consumer of the Identity capability `verifyCustomerIdentity`.
- Identity is responsible for the check result. Customer Accounts is responsible for the local interpretation of that result and for the account decision.
- A change to the promised meaning can affect the dependency even when the payload stays the same shape.

[Dependency: Identity KYC for open account](customer-accounts/dependency-identity-kyc.yaml)

In this exploratory example, a consumer review is required when the
provider's declared check scope or result meaning changes. The first
core profile will define how a dependency identifies and accepts a
specific provider revision. An unchanged payload structure does not
establish that the consumer's requirements are still met.

Questions this example leaves open are listed for review in the
[full core-definition review draft on GitHub](../definitions/core-draft.md#open-review-decisions).
The example stays exploratory at those points.

## Customer Accounts

Domain Manifest root (references optional modules and the Identity dependency):

[Customer Accounts Domain Contract](customer-accounts.yaml)

### Capability

[Capability: openRetailAccount](customer-accounts/capability-open-retail-account.yaml)

### Interaction

[Interaction: account events](customer-accounts/interaction-account-events.yaml)

### Data product

[Data product: retail account applications](customer-accounts/data-product-retail-account-applications.yaml)

### Business object

[Business object: retail account](customer-accounts/business-object-retail-account.yaml)

### Process

[Process: open retail account](customer-accounts/process-open-retail-account.yaml)

### Agent

[Agent: onboarding assistant](customer-accounts/agent-onboarding-assistant.yaml)

## Identity

Domain Manifest root:

[Identity Domain Contract](identity.yaml)

### Capability

[Capability: verifyCustomerIdentity](identity/capability-verify-customer-identity.yaml)

### Interaction

[Interaction: KYC events](identity/interaction-kyc-events.yaml)

### Data product

[Data product: KYC results](identity/data-product-kyc-results.yaml)
