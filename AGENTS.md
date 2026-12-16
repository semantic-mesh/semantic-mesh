# Repository instructions

## Purpose and language

Semantic Mesh is being prepared as a public, open-source initiative. This
repository is the source for semanticmesh.io, not a demo workspace or a private
research notebook. Use English for all repository content, documentation,
examples, code comments, commit messages, issues and pull requests.

## Public publication boundary

Treat everything merged into `main` as deliberately published and visible to
everyone, including files that the website does not render. Branches and pull
requests in a public repository are also public; they are not private workspaces.

- Commit only material intended for public contribution, maintenance or publication.
- Keep intermediate analyses, agent work logs, scratch notes, thought processes,
  brainstorming and unresolved conceptual experiments outside the repository.
- Do not invent or import unreviewed concepts, terminology, contract types or
  claims to fill gaps. Ask for the authoritative source when meaning is unclear.
- Discuss proposals in GitHub issues and pull requests. Merge reviewed outcomes,
  not transcripts or abandoned alternatives. Clearly marked standard and contract
  review drafts, and publication-ready RFC proposals, may be published as
  proposals. They remain proposals until the applicable process records a
  decision. Publishing a draft does not record acceptance. Discussion that is
  not the proposal itself stays in the issue or pull request.
- Exclude confidential information, internal source locations, credentials,
  customer material and personal data. Use fictional contract examples.
- Review every changed file for publication suitability, including files outside
  the website. Never claim that merging into `main` automatically deploys the site
  unless deployment has actually been configured and verified.

## Intended website content

The public initiative is the development of a technology-neutral contract
standard. The publication includes the architecture, the principles, the
core-definition review draft and illustrative contract examples.
Keep necessary navigation, contribution and licensing information concise.
Do not expand the site into demo applications, a runtime, implementation
prescriptions or a separate formal specification portal.

### Principles

Each principle is to have two clearly distinguished parts:

- A very short, precise definition, drafted with the care of legal text. Weigh
  every word, obligation, qualification and scope boundary. This drafting style
  does not establish legal enforceability or imply legal review.
- A fuller prose explanation of its meaning, rationale and application. It must
  remain consistent with the concise definition and must not silently introduce
  additional requirements.

Preserve the author's approved meaning. Changes to a definition require explicit
review of their semantic effect, even when the wording change appears small.

### Contracts and source separation

Show actual contract YAML and its examples directly on the website. Do not
substitute a speculative specification or a list of proposed fields for those
artifacts. Do not invent contract YAML before its content has been agreed.

Conceptual review definitions in Markdown and canonical YAML examples are
different artifacts. The published core-definition review draft is a Markdown
proposal for discussion. Do not rewrite that draft into an invented schema, and
do not remove it because an older instruction spoke only of YAML examples.

Keep machine-readable contract definitions and example files separate from
explanatory prose. Any future specification or validation artifacts must also
remain separate from prose and examples; their presence in the repository does
not make them website content. Render displayed YAML from its canonical source
file rather than maintaining a second copy in a page template.

## Changes and review

Use focused GitHub pull requests so contributors can review exact textual and
contract changes. Distinguish changes to meaning or compatibility from editorial
corrections, and explain their effect in the pull request. Follow the existing
contribution and governance process alongside these publication constraints.
Do not infer public approval from the mere presence of a file in this repository.

## Commit and pull-request authorship

Commit and pull-request authorship identifies the people responsible for a
contribution. Do not add AI-tool co-author trailers, promotional footers or
tool badges to new commit messages or pull-request descriptions. Preserve
real human co-authorship and required third-party attribution. Record review
and acceptance only when they have actually occurred. DCO certifications must
come from the responsible person.

Keep source content separate from presentation so that reviewers can assess
wording and YAML without unrelated layout changes. Preserve unrelated work in
progress. Run the checks appropriate to the files changed; website changes must
pass the documented build and static-site checks.

## GitHub reading experience and website isolation

The repository is a publication that readers can navigate directly on GitHub.
Its root README must introduce Semantic Mesh and lead to the architecture,
principles and contracts in the same conceptual order as the homepage. Put
website development instructions in `website/README.md`. Link them from
Contribute technically on the Participate page. An additional link from the
homepage is not required. Do not make installing development tools a
prerequisite for reading or reviewing the initiative.

Use ordinary GitHub-readable Markdown as the canonical source for explanatory
pages and principle definitions and explanations. Keep contract definitions and
examples in YAML, with Markdown introductions and relative links for GitHub
readers. Avoid requiring MDX, custom components or website-only syntax to
understand substantive content. Small metadata blocks may use YAML frontmatter;
do not encode prose as YAML strings.

The website must render the same canonical content rather than maintain separate
editorial copies in page templates. Adapt links and presentation as needed for
each destination, preserving meaning and navigation. Display contract YAML from
the canonical files and link to those files from the GitHub reading pages.

Contain the website package manifest,
dependency lockfile, framework configuration, source, assets and website-specific
scripts under `website/`. Repository-wide GitHub workflows and community files
may remain in their conventional locations. Keep publication content outside the
website implementation directory. The GitHub file list remains visible; this
structure prioritizes reading without claiming to hide implementation files.

## Deferred work

The content model, versioning and publication workflow will be designed later.
The website/publication and each contract must be versionable, but the relationship
between their versions has not yet been adopted. Do not treat the website package
version, a whitepaper revision or a Git commit as a contract compatibility version.

Markdown prose and YAML contract artifacts are the intended content separation.
Publication content lives in `architecture/`, `principles/` and `contracts/`.
The website uses Astro and pnpm, with its tooling under `website/`.
Do not migrate content, introduce a release scheme, create contracts or schemas,
rewrite principles, reorganize directories or configure deployment merely to
implement this guidance. Carry out those changes only as separately requested
work. Do not present recommendations as adopted project decisions.

Before an open-source release, resolve the license scope and add the applicable
license texts through the existing review process. Public visibility alone is
not an open-source license grant.
