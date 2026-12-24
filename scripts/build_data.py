#!/usr/bin/env python3
"""Generate web/data/study.json for regression-to-the-mean-trial-mirage."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "rtm-mirage-v1",
  "markers": [
    {
      "id": "pain_vas",
      "label": "Day-to-day pain VAS",
      "rho": 0.4,
      "sd": 18,
      "unit": "pts"
    },
    {
      "id": "systolic",
      "label": "Single-visit systolic BP",
      "rho": 0.65,
      "sd": 16,
      "unit": "mmHg"
    },
    {
      "id": "fasting_bg",
      "label": "Fasting glucose",
      "rho": 0.78,
      "sd": 20,
      "unit": "mg/dL"
    },
    {
      "id": "hba1c",
      "label": "HbA1c (3-mo avg)",
      "rho": 0.9,
      "sd": 1.1,
      "unit": "%"
    },
    {
      "id": "height",
      "label": "Adult height (control)",
      "rho": 0.99,
      "sd": 7.0,
      "unit": "cm"
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
