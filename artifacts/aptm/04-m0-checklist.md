# M0–M3 on a real machine (not Grok)

```bash
gh repo create proclean808/factory --private
npx create-turbo@latest factory --package-manager pnpm
mkdir -p factory/.aptm factory/packages/aptm-cli factory/skills
cp policy.yml factory/.aptm/policy.yml
cp lease.schema.json factory/.aptm/lease.schema.json
```

- [ ] M0 Turbo skeleton + CI `turbo run build test --affected`
- [ ] M1 `aptm lease open|status|close|abort` + sparse-checkout + exclusive lock
- [ ] M2 GitHub checks: `Aptm-Lease` trailer required; `actions/attest-build-provenance`
- [ ] M3 Sourcebot on factory only (optional)

Acceptance: A1 overlapping leases fail; A2 path escape rejected; A3 missing trailer fails check; A7 `.env` lease denied.

Do **not** adopt SpockTrade in v0. First app later: `venture_vault`.
