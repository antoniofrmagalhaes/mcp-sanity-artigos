# RUNBOOK - Product Delivery Eject

## Inputs

- `<DELIVERY_REMOTE_ADDRESS>`: required Git remote URL for the delivery
  repository.
- `<SOURCE_REF>`: optional source ref to snapshot. Default: `HEAD`.
- `<COMMIT_MESSAGE>`: optional delivery commit message. Default:
  `Initial commit`.

## Mandatory Input Gate

1. If `<DELIVERY_REMOTE_ADDRESS>` was not provided, stop and ask:
   `Qual remote address deve receber o snapshot de entrega?`
2. Continue only after a non-empty remote address is provided.
3. Reject the flow if the remote address is clearly the development/history
   remote and the operator did not explicitly confirm that target.

## Operating Model

Use a temporary snapshot repository. Do not remove files, untrack files, blank
`README.md`, create delivery commits, or change branches in the real project.

Recommended snapshot path:

```bash
.delivery/product-delivery-eject
```

## Operational Flow

1. Preflight real project state:

```bash
git status --short --branch
git branch --show-current
git remote -v
git rev-parse --verify <SOURCE_REF>
git ls-files docs | sed -n '1,20p'
```

2. Stop if the real project has dirty changes unless the operator explicitly
   confirms that the dirty working tree should be included or ignored.

3. Create a temporary snapshot from `<SOURCE_REF>`:

```bash
rm -rf .delivery/product-delivery-eject
mkdir -p .delivery/product-delivery-eject
git archive --format=tar --output=.delivery/product-delivery-eject/source.tar <SOURCE_REF>
tar -xf .delivery/product-delivery-eject/source.tar -C .delivery/product-delivery-eject
rm -f .delivery/product-delivery-eject/source.tar
```

4. Prepare the delivery snapshot:

```bash
rm -rf .delivery/product-delivery-eject/docs
: > .delivery/product-delivery-eject/README.md
```

5. Validate the cleanup before initializing Git:

```bash
test ! -d .delivery/product-delivery-eject/docs
wc -c .delivery/product-delivery-eject/README.md
test ! -d .delivery/product-delivery-eject/.git
```

Expected results:

- `docs` does not exist.
- `README.md` is empty or contains only a newline.
- No `.git` directory exists in the snapshot yet.

6. Initialize the delivery repository:

```bash
git -C .delivery/product-delivery-eject init --template=
git -C .delivery/product-delivery-eject add -A
git -C .delivery/product-delivery-eject commit -m "<COMMIT_MESSAGE>"
git -C .delivery/product-delivery-eject branch -M main
git -C .delivery/product-delivery-eject remote add origin <DELIVERY_REMOTE_ADDRESS>
```

7. Push the clean delivery snapshot:

```bash
git -C .delivery/product-delivery-eject push --force-with-lease -u origin main
```

Use `--force-with-lease` because this runbook intentionally replaces the
delivery repository `main` with a clean snapshot while avoiding blind overwrite
when the remote moved unexpectedly.

8. Verify delivery remote state:

```bash
git ls-remote <DELIVERY_REMOTE_ADDRESS> refs/heads/main
git -C .delivery/product-delivery-eject log --oneline -1
git -C .delivery/product-delivery-eject status --short --branch
```

9. Clean up the temporary snapshot:

```bash
rm -rf .delivery/product-delivery-eject
```

10. Final real project verification:

```bash
git status --short --branch
git remote -v
```

## Failure Policy

- Any failure before the push must stop the run immediately.
- Any failure during push must stop the run and report:
  - delivery remote address
  - local delivery commit hash
  - command attempted
  - error summary
  - whether the remote was changed
- Do not retry with a different remote unless the operator explicitly supplies
  or confirms it.
- Do not fall back to committing delivery cleanup in the real project.

## Hard Stops

- `<DELIVERY_REMOTE_ADDRESS>` is missing.
- Real project has dirty changes and the operator has not confirmed how to
  handle them.
- Snapshot still contains `docs` after cleanup.
- `README.md` is not blank after cleanup.
- Git initialization happens in the real project instead of the snapshot.
- The target remote is ambiguous or appears to be the development/history
  repository without explicit confirmation.
- A build command would be required to continue.

## Final Evidence

- Delivery remote address.
- Delivery branch: `main`.
- Delivery commit hash and message.
- Verification that `docs` was removed from the snapshot.
- Verification that `README.md` was blank in the snapshot.
- Final real project branch and status.
- Confirmation that no delivery cleanup commit was created in the real project.
