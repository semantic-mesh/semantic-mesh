# Example: Customer Accounts

Publication version 0.1.0.

This fictional banking example illustrates the context two domains need to
exchange. The YAML is exploratory. The next review will define the capability
reference, result meaning and change rules that connect the two descriptions.

Customer Accounts publishes a Domain Contract for retail current accounts.
Opening an account depends on Identity, which owns customer identity and KYC.
Each domain keeps its own ubiquitous language. Semantic Mesh sits at the
handoff between them.

![Customer Accounts and Identity as two bounded contexts. Customer Accounts requests a KYC check and receives identityVerified; an explicit anti-corruption mapping yields kycCheckResult for the account decision owned by Customer Accounts.](customer-accounts.svg)

## The story

A customer applies for a retail current account. Customer Accounts owns
the `openRetailAccount` capability. Time to open is the visible outcome
it delivers. That outcome KPI is event-driven: it starts at
`applicationSubmitted` and ends at `accountOpened`. Outcome KPIs are a
candidate exchange with [Apache Ossie (incubating)](https://ossie.apache.org/);
the mapping is part of the next shared-profile work.

Before the account is opened, Customer Accounts needs a KYC result from
Identity. Identity owns the `verifyCustomerIdentity` capability. Time to
verify is the visible outcome it delivers. That outcome KPI is
event-driven: it starts at `kycRequested` and ends at `identityVerified`.

`identityVerified` is a result supplied by Identity. In Customer Accounts
that evidence is read as `kycCheckResult`. `accountOpened` is an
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

Domain Manifest root (references optional modules and the Identity dependency):

[Customer Accounts Domain Contract](customer-accounts.yaml)

Referenced modules and the first dependency proof:

[Capability: openRetailAccount](customer-accounts/capability-open-retail-account.yaml)

[Interaction: account events](customer-accounts/interaction-account-events.yaml)

[Data product: retail account applications](customer-accounts/data-product-retail-account-applications.yaml)

[Business object: retail account](customer-accounts/business-object-retail-account.yaml)

[Process: open retail account](customer-accounts/process-open-retail-account.yaml)

[Agent: onboarding assistant](customer-accounts/agent-onboarding-assistant.yaml)

[Dependency: Identity KYC for open account](customer-accounts/dependency-identity-kyc.yaml)

## Identity

Domain Manifest root:

[Identity Domain Contract](identity.yaml)

Referenced modules:

[Capability: verifyCustomerIdentity](identity/capability-verify-customer-identity.yaml)

[Interaction: KYC events](identity/interaction-kyc-events.yaml)

[Data product: KYC results](identity/data-product-kyc-results.yaml)
