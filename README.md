# Regression-to-the-Mean Mirage

**Question:** If you enroll only the sickest patients in an uncontrolled study, how much do they 'improve' with ZERO treatment?

> Exact truncated-normal expectation E[X₂ − X₁ | X₁ > c] = −(1 − ρ)·σ·φ(z)/(1 − Φ(z)) across test–retest correlations ρ.

Part of the open-calculation Tier 3 series (`#322`, `Medical blindspots & trial forensics`). Parent scaffold: `PlaceboAtlas`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/regression-to-the-mean-trial-mirage/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Assumes bivariate Gaussian joint measurements with equal marginal variances.
- Only applies to uncontrolled before/after selection, not properly randomized arms.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
