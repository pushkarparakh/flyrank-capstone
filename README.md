# FlyRank ML Internship Capstone
## CTR / Engagement Opportunity Scoring

> **Author:** Pushkar Parakh  
> **Lane:** Lane 4 — CTR / Engagement Opportunity Scoring  
> **Data:** FlyRank ML Internship Dataset (Hugging Face, gated release)

---

## 📄 Research Paper

**🔗 Live Paper:** [https://pushkarparakh.github.io/flyrank-capstone/](https://pushkarparakh.github.io/flyrank-capstone/)

The deployed research paper covers:
- **Question:** Which visible pages are under-capturing clicks, and why?
- **Method:** Gradient-boosted opportunity scorer with CTR residuals, impressions-weighted ranking
- **Result:** Ranked action playbook with confidence tiers and reason codes

---

## 📁 Repository Structure

```
flyrank-capstone/
├── work/                          # All weekly assignment notebooks
│   ├── 01_data_exploration.ipynb         # Week 1: EDA & warehouse tour
│   ├── 02_feature_engineering.ipynb      # Week 2-3: Signal extraction
│   ├── 03_baseline_model.ipynb           # Week 4-5: Baseline CTR model
│   ├── 04_opportunity_scorer.ipynb       # Week 5-6: Full scorer pipeline
│   ├── 05_validation_leakage_checks.ipynb # Week 6-7: Honest validation
│   └── capstone_ctr_opportunity.ipynb    # Week 8: Full capstone notebook
├── submission/
│   └── paper_url.txt                     # Direct URL to deployed paper
├── docs/                          # GitHub Pages source (research paper)
│   ├── index.html
│   ├── css/
│   └── js/
└── .github/workflows/
    └── pages.yml                  # Auto-deploy to GitHub Pages
```

---

## 🚀 Reproducing the Analysis

### Requirements
```bash
pip install duckdb pandas scikit-learn lightgbm matplotlib seaborn huggingface_hub
```

### Data Access
Data lives on Hugging Face (gated — request 2-minute access):
```python
import duckdb
# See work/01_data_exploration.ipynb for full setup
```

### Run Notebooks in Order
```bash
jupyter notebook work/01_data_exploration.ipynb
# ... proceed through 02 → 03 → 04 → 05 → capstone
```

---

## 🏷️ Data Credit

Built on the **FlyRank ML Internship dataset** — [flyrank.ai](https://flyrank.ai)

All analysis uses aggregate, public-safe signals. No client names, domains, URLs, private queries, or credentials are included.

---

## 📜 License

MIT — see [LICENSE](LICENSE)
