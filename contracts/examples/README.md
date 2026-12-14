# Example: Customer Accounts

Publication version 0.1.0.

Customer Accounts publishes a Domain Contract for retail current accounts.
Opening an account depends on Identity, which owns customer identity and KYC.
Each domain keeps its own ubiquitous language. Semantic Mesh sits at the
handoff between them.

![Customer Accounts and Identity as two bounded contexts, side by side from left to right. Customer Accounts requests a KYC check from Identity.](customer-accounts.svg)

## The story

A customer applies for a retail current account. Customer Accounts owns
the `openRetailAccount` capability. Time to open is the visible outcome
it delivers. That outcome KPI is event-driven: it starts at
`applicationSubmitted` and ends at `accountOpened`. Outcome KPIs are
exchanged with [Apache Ossie (incubating)](https://ossie.apache.org/).

Before the account is opened, Customer Accounts needs a KYC result from
Identity. Identity owns the `verifyCustomerIdentity` capability. Time to
verify is the visible outcome it delivers. That outcome KPI is
event-driven: it starts at `kycRequested` and ends at `identityVerified`.

`identityVerified` is a result supplied by Identity. `accountOpened` is an
account decision owned by Customer Accounts. The former does not imply the
latter. An adapter at each boundary exposes that contracted meaning from the
systems inside the domain. An anti-corruption layer keeps Identity's KYC
language from becoming the interior language of Customer Accounts.

An AI agent assisting with onboarding can use this context to identify the
relevant capability and its constraints. Invoking it still requires runtime
authorization and any required human decision. A change to what a KYC result
means must be visible to Customer Accounts, even if the API's data structure
is unchanged.

## Customer Accounts

[Customer Accounts Domain Contract](customer-accounts.yaml)

## Identity

[Identity Domain Contract](identity.yaml)
