"""
Save each API answer as a static JSON file for the Azure Static Web Apps build.

The dashboard's data already lives in src/data/*.json, refreshed every 6 hours
by the auto-update GitHub Action, so the endpoints in api/ never need to run
per visit. This calls each handler once, the same way a request would, and
writes its JSON body to frontend/public/data/<name>.json. The frontend reads
those files (see frontend/src/api.ts).

    python scripts/build_static_api.py
"""
import importlib.util
import io
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API_DIR = os.path.join(ROOT, "api")
OUT_DIR = os.path.join(ROOT, "frontend", "public", "data")
ENDPOINTS = ["depression", "teams", "recent-games", "upcoming-events"]

sys.path.insert(0, ROOT)
sys.path.insert(0, API_DIR)


def run_handler(name):
    path = os.path.join(API_DIR, f"{name}.py")
    spec = importlib.util.spec_from_file_location(f"api_{name.replace('-', '_')}", path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)

    # Build the handler without a socket and capture what it writes.
    h = object.__new__(module.handler)
    h.wfile = io.BytesIO()
    status = {}
    h.send_response = lambda code, message=None: status.setdefault("code", code)
    h.send_header = lambda *a, **k: None
    h.end_headers = lambda: None
    h.do_GET()
    body = h.wfile.getvalue().decode()
    return status.get("code", 0), json.loads(body)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    failed = []
    for name in ENDPOINTS:
        code, data = run_handler(name)
        with open(os.path.join(OUT_DIR, f"{name}.json"), "w") as f:
            json.dump(data, f, separators=(",", ":"))
        ok = code == 200 and data.get("success", True)
        print(f"{'ok ' if ok else 'ERR'} {name}: HTTP {code}")
        if not ok:
            failed.append(name)
    if failed:
        sys.exit(f"Failed endpoints: {', '.join(failed)}")


if __name__ == "__main__":
    main()
