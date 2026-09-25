# TurboPro contracts (M1)

Runtime records are Draft 2020-12 **schemas**. The architecture handoff is an **instance** of `handoff.v1.schema.json`.

```
python3 src/validate.py
```

Persisted keys only: `task`, `attempt`, `grant`, `builder`, `verifier`, `buildEnvelope`, `evidencePackage`. Aliases are docs.

Hashes: RFC 8785 JCS → `sha256:<hex>`. Sign JSON after YAML parse, never raw YAML.

Evidence Package is a **manifest of CAS blobs**, not a giant JSON payload.
