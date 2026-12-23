# Releasing DeepSeek-Harness-Desktop

DeepSeek-Harness-Desktop uses two long-lived branches:

- `dev`: default branch for daily development
- `main`: release-ready history only

## Normal release flow

1. Develop and validate on `dev`.
2. Update the matching versions in `package.json` and `packages/core/package.json` on `dev`:

   ```bash
   npm version patch --no-git-tag-version
   npm version patch --no-git-tag-version --prefix packages/core
   pnpm install --lockfile-only
   pnpm check
   ```

3. Open a pull request to `main`. CI requires matching CLI and Core versions and checks new
   versions against npm. Public runtime changes require a version bump. Changes confined to
   the private HTTP adapter, Desktop, documentation or workflows can keep the existing versions.
4. On a push to `main`, `release.yml` calls the same `ci.yml` checks. It compares both
   manifests with the commit before the entire push. A version change requires successful CI
   and all three Desktop compatibility builds before creating a `vX.Y.Z` tag and GitHub Release.
   A cancelled build blocks publication. Unchanged versions skip release creation and npm retries.
   To recover a skipped or partial release, re-run the original version-bump workflow.
   If `main` advanced, the original commit must still be an ancestor and only documentation,
   Desktop or private HTTP adapter files may differ. Changes to the workflows or either
   public package block this retry. A tag belonging to another commit blocks publication.

After creating the GitHub Release, `.github/workflows/release.yml` directly calls
`.github/workflows/publish.yml`. The publishing workflow verifies that the tagged commit belongs to
`main`, checks that `vX.Y.Z` matches both package manifests, runs the complete test and packed-install
suite, creates the `deepseek-harness-desktop` and `deepseek-harness-desktop-core` tarballs, uploads them as workflow
artifacts, and publishes those exact tarballs to npm. The CLI tarball embeds the matching Core build,
so CLI users do not depend on a separate Core registry download. Existing npm versions are detected
independently and skipped so retries can recover if only one package was published.

## npm authentication

Both npm packages use Trusted Publishing; no `NPM_TOKEN` repository secret is required. The one-time
publisher configuration for each package is:

1. In both package settings pages on npmjs.com, add a GitHub Actions trusted publisher:
   - GitHub owner: `ShuaixinHuang`
   - Repository: `deepseek-harness-desktop`
   - Workflow filename: `release.yml`
   - Allowed action: `npm publish`
2. Keep `id-token: write` on both `release.yml` and the reusable `publish.yml` workflow. Because npm
   validates the calling workflow for reusable workflows, the trusted publisher must name
   `release.yml`.
3. Use npm 11.5.1 or newer in the runner. The workflow pins npm 11.19.0.

Trusted Publishing exchanges GitHub's short-lived OIDC identity directly with npm and automatically
adds provenance. Future releases do not require an npm token or a one-time password.

## Recommended GitHub settings

Protect `main` with these repository rules:

- require a pull request before merging
- require the `CI / check` status check
- block force pushes and branch deletion
- allow releases only from tags created on `main`

Keep `dev` as the repository default branch.

## Desktop releases

The Electron application under `apps/desktop` has an independent version and release line. Desktop
changes merge through `dev` like the rest of the repository, but they do not require a CLI/Core version
bump. Push a tag matching `desktop-v<version>` (for example, `desktop-v0.1.0`) from a commit on `main`
to build the macOS, Windows, and Linux artifacts and create a draft GitHub Release. Tagged macOS
builds require the same six Apple repository secrets: `APPLE_CERTIFICATE`,
`APPLE_CERTIFICATE_PASSWORD`, `APPLE_SIGNING_IDENTITY`, `APPLE_ID`, `APPLE_PASSWORD`, and
`APPLE_TEAM_ID`. The workflow signs the application, notarizes it, then notarizes and staples both
architecture-specific DMGs before uploading them. Windows and Linux packages are currently unsigned.

The default macOS host is `macos-15-intel`. Both DMG and ZIP files must be present for
ARM64 and x64. The smoke test runs the native app for the selected host. If the job ends
before a runner is assigned, run Desktop manually on the same branch with `platform=macos`,
`release=false` and an ARM64 host (`macos-15` or `macos-26`). This checks the build
without using signing credentials or creating a release.

The Desktop workflow also runs compatibility builds when either `apps/desktop` or `packages/core`
changes. Keep `apps/desktop/package.json` on `workspace:*` for Core so a single pull request validates
both sides of an RPC or API change before either product is released.
