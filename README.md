# ddra-scratch

A deliberately tiny project used as a **live test target** for
[durable-upgrade-agent](https://github.com/ivgenich/durable-upgrade-agent): a service that repairs
failing Dependabot/Renovate pull requests and must never push the same fix twice, even when killed mid-run.

- `js-yaml` is pinned to 3.x on purpose. Version 4 removed `safeLoad`, so Dependabot's upgrade PR fails CI.
- Commits from the GitHub App `durable-upgrade-agent-dev` on PR branches are test traffic.
- The CI step "privilege probe" records whether a run received repository secrets (prints only present/absent).

Not a real project. Do not use.

