# Runbook Documentation - Product Delivery Eject

## Purpose

This runbook standardizes how to publish a clean delivery snapshot of the product
to a separate Git remote without changing or committing the real project history.

## Scope

- In scope: temporary snapshot creation, `docs` removal, `README.md` cleanup,
  fresh Git initialization, delivery remote setup, initial commit, and push to
  `main`.
- Out of scope: preserving delivery-repo history, changing the development
  remote, production deploy execution, dependency installation, and build.

## Runbook Files

- `RUNBOOK.md`: operational execution only.
- `README.md`: documentation, definitions, rules, and examples.

## Required Input

- `<DELIVERY_REMOTE_ADDRESS>`: Git remote that will receive the clean delivery
  snapshot.

If `<DELIVERY_REMOTE_ADDRESS>` is not provided, the operator must ask for it and
must not continue until it is supplied.

## Definitions

- `Real project`: the current repository with full source history and `docs`
  tracked.
- `Delivery snapshot`: a temporary copy of the current product source prepared
  for handoff.
- `Eject`: publishing the delivery snapshot to another repository as a clean
  `main` branch.
- `Remote address`: the Git URL used as `origin` in the delivery snapshot.

## Delivery Rules

- The real project history must remain untouched.
- Do not commit the delivery cleanup to the development repository.
- Remove `docs` only inside the temporary snapshot.
- Blank `README.md` only inside the temporary snapshot.
- Publish from a fresh Git repository or equivalent orphan snapshot.
- Push the delivery snapshot to `main`.
- Do not run `build` as part of this runbook.

## Default Naming

- Snapshot directory: `.delivery/product-delivery-eject`
- Commit message: `Initial commit`
- Branch: `main`

## Exit Criteria

- Delivery remote `main` points to the clean delivery commit.
- Delivery snapshot has no `docs` directory.
- Delivery snapshot has a blank `README.md`.
- Real project remains on its original branch with clean status.
- Development remote configuration remains unchanged unless explicitly requested.
