# DEPLOYMENT.md

## Overview

This document provides a high-level description of the flow of events in the release and production pipeline for ZKsync Portal. It outlines the processes for preview, staging, and production deployments, as well as the role of automated and manual steps in ensuring quality and reliability.

---

## Release and Deployment Workflow

### 1. Pull Request Creation

When a feature or bug fix is ready for review:

- A **Pull Request (PR)** is opened.
- The PR undergoes **code review** to ensure compliance with standards and to verify that the changes maintain the core functionality of the portal.
- A **preview deployment** is triggered automatically for the PR. This creates a live, temporary environment that reflects the proposed changes.
  - The preview deployment URL is shared for validation and testing.
  - The environment is configured to expire after 7 days to prevent resource waste.

### 2. Merge to Main

Once the PR is approved and tests have passed:

- The PR is merged into the `main` branch.
- An automated workflow:
  - Deploys the merged changes to the **staging environment**.
  - Assigns a new semantic version number to the release using `semantic-release`.
- The staging environment allows for integration testing and broader validation of the changes.

### 3. Staging Validation

After deployment to staging:

- **Testing**: Testing is conducted to ensure key user flows are functioning as expected.
- **Validation**: Maintainers verify the functionality and performance of the changes in the staging environment.
- **Feedback**: Any identified issues are addressed through additional PRs that follow the same workflow as described above.

### 4. Production Deployment

Once changes in staging are validated:

- A maintainer starts the `Deploy Package to Production` workflow **from `main`** and enters the release tag (e.g. `v1.49.0`).
- The workflow checks that the tag is a release tag (`vMAJOR.MINOR.PATCH`) and that its commit is on `main`. Otherwise it stops.
- It builds that commit, then waits in the `production` GitHub environment. A required reviewer who is not the person who started the run must approve it.
- The deploy job signs in to Google Cloud with a short-lived Workload Identity Federation token. That identity accepts runs on `main` only. There is no stored hosting key.
- It deploys to the `live` channel of the `web` target in the Firebase project `zksync-dapp-wallet-v2`.

The `Deploy Package to Preview` workflow deploys a release to a 7-day preview channel of the **staging** project (`staging-zksync-dapp-wallet-v2`). It cannot reach production.

**Hotfixes**: Urgent fixes take the same path, without waiting for a scheduled release:

- A PR is created and reviewed.
- After approval, it is merged and released, and the new release tag goes through the same production workflow and approval.

---

## Deployment Environment Overview

| Environment  | Purpose                               | Deployment Trigger     | Expiration  |
|--------------|---------------------------------------|------------------------|-------------|
| **Preview**  | Temporary environment for PR testing | Automatic on PR open   | 7 days      |
| **Staging**  | Integration testing and validation   | Automatic on merge     | N/A         |
| **Production**| Live environment for end users       | Manual trigger from `main`, approved in the `production` environment | N/A |

---

## Versioning and Release Management

- **Semantic Versioning**: All releases adhere to semantic versioning (`<major>.<minor>.<patch>`).
- **Version Assignment**: New versions are assigned automatically during the staging deployment workflow via `semantic-release`.
- **Release Notes**: Automatically generated and attached to each versioned release in GitHub.
