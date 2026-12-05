"""Generate the committed offline browser copy from the canonical model database."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--check", action="store_true", help="check that models.js matches models.json")
args = parser.parse_args()
models = json.loads((ROOT / "models.json").read_text(encoding="utf-8"))
output = "globalThis.MODELS = " + json.dumps(models, ensure_ascii=False, indent=2) + ";\n"
target = ROOT / "models.js"

if args.check:
    if target.read_text(encoding="utf-8") != output:
        parser.exit(1, "models.js is out of date. Run python3 build.py.\n")
else:
    target.write_text(output, encoding="utf-8")
