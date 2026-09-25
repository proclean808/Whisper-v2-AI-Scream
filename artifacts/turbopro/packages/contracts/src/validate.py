#!/usr/bin/env python3
"""Validate TurboPro contract instances against Draft 2020-12 schemas."""
from __future__ import annotations

import json
import sys
from pathlib import Path

from jsonschema import Draft202012Validator
from referencing import Registry, Resource
from referencing.jsonschema import DRAFT202012

ROOT = Path(__file__).resolve().parents[1]
SCHEMA_DIR = ROOT / "schemas"
EXAMPLE_DIR = ROOT / "examples"
HANDOFF = Path("/workspace/artifacts/turbopro/TurboPro-MonoRepo-Build-Handoff.json")
BRAND = Path("/workspace/artifacts/turbopro/packages/brand/brand-kit.v1.json")


def load_registry() -> Registry:
    registry = Registry()
    for path in SCHEMA_DIR.rglob("*.schema.json"):
        schema = json.loads(path.read_text())
        sid = schema.get("$id")
        if not sid:
            raise SystemExit(f"schema missing $id: {path}")
        registry = registry.with_resource(sid, Resource.from_contents(schema, default_specification=DRAFT202012))
    return registry


def validate(instance: dict, schema_id: str, registry: Registry) -> None:
    schema = registry[schema_id].contents
    Draft202012Validator(schema, registry=registry).validate(instance)


def main() -> int:
    registry = load_registry()
    failures = 0
    pairs = [
        (EXAMPLE_DIR / "serving-fingerprint.example.json", "https://schemas.turbopro.dev/serving-fingerprint.v1.schema.json"),
        (EXAMPLE_DIR / "capability-grant.example.json", "https://schemas.turbopro.dev/capability-grant.v1.schema.json"),
        (EXAMPLE_DIR / "ledger-event.example.json", "https://schemas.turbopro.dev/ledger-event.v1.schema.json"),
        (HANDOFF, "https://schemas.turbopro.dev/handoff.v1.schema.json"),
        (BRAND, "https://schemas.turbopro.dev/brand-kit.v1.schema.json"),
    ]
    for path, sid in pairs:
        data = json.loads(path.read_text())
        try:
            validate(data, sid, registry)
            print(f"OK  {path.name}  <-  {sid.rsplit('/', 1)[-1]}")
        except Exception as exc:
            failures += 1
            print(f"FAIL  {path.name}: {exc}", file=sys.stderr)
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
