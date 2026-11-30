# Prepare an execution host

1. Confirm the host, repository, scope and actual permissions with the owner or its existing approval. Use the supported provider's project and runtime setup; keep local configuration and credentials off Git.
2. Clone the approved repository. Read its current instructions and review the installer before running it. Run `./install.sh` and `./install.sh --check` in the login environment. A repository allowlist authorizes only its exact intended destination.
3. Verify provider availability, working directory, loaded instructions, existing containment and capacity. Use a bounded handoff to verify that an authorized session can accept and report work. Installation does not start a session or make changes to host limits.
4. To update a clean approved checkout, run `propagate.sh --self <checkout> <approved-origin> <reviewed-commit>`. Use the approved origin URL and the full reviewed commit for main. Resolve local divergence without resetting, cleaning or overwriting it. Plans, adapters and live approval records stay in the owner's workspace.
