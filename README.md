# SchemeReady India

> Making Indian government schemes easier to discover, check eligibility for, and understand document requirements before applying, while testing AI accuracy across Indian languages.

[Visit the deployed website](https://scheme-ready-india.vercel.app/)

## What is SchemeReady India

SchemeReady India is an independent open-source project. It is not a government platform and does not approve or submit applications or verify government records. The project has two planned modules: SchemeReady and IndicEval.

## The problem

Scheme information can be spread across many official sources. People may find it hard to understand eligibility, prepare documents, or find guidance in a familiar language. AI answers also need to be checked against reliable information.

## Vision and objectives

The vision is to make Indian government schemes easier to discover, understand, and prepare for, while testing AI answers across Indian languages.

The project aims to:

- Organize central and state scheme information with official source links.
- Explain eligibility and document requirements in plain language.
- Help people identify information they still need to confirm.
- Build IndicEval test cases that check AI answers against scheme references.

## SchemeReady

**Planned:** SchemeReady will help people find schemes, understand eligibility, review document requirements, and notice missing information. Scheme details will need official government sources. It will not submit applications or verify government records.

## IndicEval

**Planned:** IndicEval will test AI answers about schemes in Indian languages, including Telugu-English code-mixed questions. Its test cases will compare answers with SchemeReady scheme data as the reference. No evaluation runner or validated results exist yet.

## How the proposed system works

1. Contributors prepare scheme references from official sources.
2. SchemeReady uses those references to present proposed scheme guidance.
3. IndicEval uses the same references to check proposed AI answers.
4. Users confirm current details on the relevant official government website.

These are planned product steps. Only the static website and project documentation are implemented.

## Current status

| Exists today | Planned |
| --- | --- |
| Static HTML, CSS, and JavaScript website, deployed on [Vercel](https://scheme-ready-india.vercel.app/) | Scheme discovery, eligibility guidance, document explanations, and a backend |
| Project documentation and contribution guidance | A rules engine; none exists yet |
| Issue templates, pull request template, and reusable YAML templates | A reviewed central and state scheme dataset; no scheme dataset exists yet |
| One clearly fictional IndicEval sample case | Indic-language datasets and an evaluation runner; no runner or evaluation results exist yet |

The sample case is an illustration, not a real scheme or an evaluation result. AI accuracy has not been validated.
No rules engine, evaluation runner, or scheme dataset exists yet.

## Planned features

- Browse central and state scheme references.
- Review eligibility and required documents from official sources.
- Identify information a person may need to confirm before applying.
- Build language-aware IndicEval datasets and regression test cases.
- Check AI answers against SchemeReady references.

## Technology

### Used now

- HTML5, CSS3, and vanilla JavaScript for the static website.
- Markdown for documentation.
- YAML for proposed data formats and the illustrative sample.
- Relative paths make the site compatible with GitHub Pages. The current deployment is on Vercel.

### Proposed for later (not selected or implemented)

- A backend and its runtime.
- Data storage and an API.
- A scheme rules engine.
- An IndicEval evaluation runner and test tooling.

No backend technology has been selected.

## Repository structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── add_or_update_scheme.md
│   │   ├── bug_report.md
│   │   ├── feature_request.md
│   │   ├── propose_indiceval_test_case.md
│   │   └── research_task.md
│   └── PULL_REQUEST_TEMPLATE.md
├── assets/
│   ├── css/
│   │   ├── .gitkeep
│   │   └── style.css
│   ├── images/
│   │   └── .gitkeep
│   └── js/
│       ├── .gitkeep
│       └── script.js
├── data/
│   ├── indic-eval/
│   │   └── sample-test-case.yaml
│   └── schemes/
│       └── _template.yaml
├── docs/
│   ├── ARCHITECTURE.md
│   ├── PROJECT_OVERVIEW.md
│   ├── ROADMAP.md
│   └── RULE_FORMAT.md
├── .gitignore
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── index.html
├── LICENSE
├── README.md
└── SECURITY.md
```

## Getting started

The website is static. It has no backend and needs no build step.

1. Clone the repository.
2. From the repository directory, start a local static server:

   ```sh
   python -m http.server 8000
   ```

   On Windows, `py -m http.server 8000` may be used if `python` is not on your PATH.

3. Open [http://localhost:8000](http://localhost:8000).
4. Stop the server with `Ctrl+C`.

You can also open `index.html` directly in a browser.

## Contribution opportunities

All product work below is planned.

### SchemeReady

- Research official sources for scheme references.
- Document eligibility and document requirements from cited sources.
- Help plan a review process and future backend.

### IndicEval

- Propose fictional test cases in Indian languages and code-mixed forms.
- Define expected answer criteria and evaluation categories.
- Help plan datasets and future evaluation tests.

### Shared

- Improve the website, documentation, and accessibility.
- Review data formats and source-checking guidance.
- Help with future testing, translations, and project planning.

## Good first contributions

These small tasks can be done without knowing the whole project:

1. Check the mobile menu with a keyboard and document any issue.
2. Review one website section for unclear wording and suggest a plain-language edit.
3. Check internal website links and report any broken path or anchor.
4. Clarify one field in `docs/RULE_FORMAT.md` without adding real scheme details.
5. Draft a short checklist for checking an official scheme source.
6. Propose one fictional IndicEval case about an answer that lacks a source.
7. Suggest consistent language and category names for future IndicEval cases.
8. Document options and open questions for a future backend; do not build one.
9. Review the contribution guide for steps that need more detail.

## Contribution workflow

1. Fork the repository.
2. Create a branch for your change.
3. Make the change and test it locally.
4. Update related documentation.
5. Push your branch and open a pull request.

Every scheme data contribution must include an official government source link. Larger changes should start with an issue. See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## Data privacy and security

Do not add Aadhaar numbers, bank details, or personal data anywhere in the repository. Use fictional examples only. Do not commit credentials, API keys, or other secrets. Report security issues using the process in [SECURITY.md](SECURITY.md).

## Responsible AI principles

- Use official sources as the first reference.
- Any future AI-generated explanation must be labelled separately from official information.
- Do not claim AI accuracy without published evaluation results.
- Users should confirm current details on the relevant official government website.

## Roadmap summary

- **Foundation:** Website and project documentation are implemented.
- **Core development:** Scheme data review and guidance are planned.
- **Evaluation improvements:** IndicEval datasets and evaluation are planned.
- **Future expansion:** More state, language, and test case coverage is planned.

See the [detailed roadmap](docs/ROADMAP.md).

## License and acknowledgements

This project is released under the [MIT License](LICENSE). Contributions are guided by [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md), adapted from the [Contributor Covenant, version 2.1](https://www.contributor-covenant.org/version/2/1/code_of_conduct.html).