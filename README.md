# SchemeReady India

> Making Indian government schemes easier to discover, check eligibility for, and understand document requirements before applying, while testing AI accuracy across Indian languages.

[Visit the website](https://scheme-ready-india.vercel.app/)

## About SchemeReady India

SchemeReady India is an independent open-source project. It is designed to bring scheme discovery, eligibility guidance, document guidance, missing-information checks, multilingual AI guidance, and answer evaluation into one connected system.

Scheme reference information provides the basis for guidance and for comparing AI-generated answers. The project does not submit applications, guarantee eligibility or benefits, verify government records, or represent an official government service.

## Problem

Government scheme information can be spread across central and state sources. People may need to interpret eligibility conditions, find document requirements, and identify missing details before applying. AI guidance can also contain unsupported or inconsistent statements.

## Project goals

The project aims to:

- Make central and state government schemes easier to discover.
- Explain eligibility and document requirements using scheme reference information.
- Help people identify information that may be missing.
- Support questions in Indian languages and Telugu-English code-mixed language.
- Compare AI-generated answers against scheme reference information.
- Keep official sources visible and distinguish them from AI guidance.

## How the system works

1. A person discovers a relevant central or state scheme.
2. Scheme reference information provides the basis for understanding the scheme.
3. The system is designed to guide the person through eligibility requirements.
4. It explains documents associated with the scheme.
5. It helps identify information that may be missing.
6. A person can ask questions in supported Indian languages.
7. AI-generated answers can be evaluated against scheme reference information for accuracy, consistency, and source support.

Scheme reference information remains the central evidence source. This workflow does not create an application or contact a government authority.

## Core capabilities

- Scheme discovery
- Eligibility guidance
- Document requirement guidance
- Missing-information checks
- Multilingual AI guidance
- Answer evaluation against scheme references

These are connected parts of one system. "SchemeReady" and "IndicEval" may be used as internal work-area labels. They are not separate products.

## Unified system architecture

Scheme reference information is the centre of the architecture. A person uses it to discover schemes and ask questions in Indian languages. Official government sources feed the reference information, which supports discovery and guidance. Answer evaluation compares AI-generated answers with the reference information.

See [Architecture](docs/ARCHITECTURE.md) for the system design and diagram.

## Example user journey

The following is fictional. It is an illustration only and does not describe real scheme rules.

Ananya Sharma is an illustrative name for a person exploring a fictional scheme. She searches a central scheme area and selects a placeholder record. The system points her to the fictional record's source notes, eligibility questions, and document list. It also identifies that one piece of information is missing from the record. Ananya then asks in Telugu-English whether the placeholder list is complete. The guidance explains what the reference contains and reminds her to confirm current details with an official government source.

No real scheme benefits, eligibility rules, deadlines, or document requirements are described in this example.

## Tech stack

### Website

- HTML
- CSS
- JavaScript
- Vercel

### Data and documentation

- YAML
- Markdown

### Backend and evaluation technologies

- Python
- FastAPI
- pytest
- PostgreSQL
- Pluggable LLM providers
- GitHub Actions

These are the project's intended technical direction. They are not described as existing dependencies or working integrations.

## Repository structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── add_or_update_scheme.md
│   │   ├── bug_report.md
│   │   ├── feature_request.md
│   │   ├── propose_ai_answer_test_case.md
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

## Local setup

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

## Contributing

All contributions should support the same project purpose and use source-aware, privacy-safe practices.

Scheme data contributions must include official government source links. Contributors must not invent scheme details, eligibility criteria, benefits, deadlines, or document requirements. Use fictional examples only when the purpose is illustration.

Read [CONTRIBUTING.md](CONTRIBUTING.md) for practical contribution steps.

## Good first contributions

These small tasks can be done without knowing the whole project:

1. Check the mobile menu with a keyboard and document any issue.
2. Review one website section for unclear wording and suggest a plain-language edit.
3. Check internal website links and report any broken path or anchor.
4. Clarify one field in `docs/RULE_FORMAT.md` without adding real scheme details.
5. Draft a short checklist for checking an official scheme source.
6. Propose one fictional AI answer test case about an answer that lacks a source.
7. Suggest consistent language and category names for AI answer test cases.
8. Document open questions for a future backend or evaluation process without adding one.
9. Review the contribution guide for steps that need more detail.

## Privacy and responsible AI

Do not add Aadhaar numbers, bank details, passwords, credentials, or unnecessary personal data. Use fictional examples and placeholders for illustrative material.

AI guidance must be distinguished from official government information. The project aims to evaluate answers against scheme references, but no evaluation result should be presented as validated evidence unless the relevant evaluation has been run and reviewed.

Users should confirm current details through official government sources before applying.

## Roadmap

1. Project foundation and repository structure
2. Scheme information and guidance workflows
3. Multilingual AI guidance and answer evaluation
4. Testing, language coverage, and expansion

See the [detailed roadmap](docs/ROADMAP.md).

## Disclaimer

SchemeReady India is an independent open-source project. It is not affiliated with or endorsed by any government department or authority. It does not submit applications or verify government records. Eligibility and benefits cannot be guaranteed.

## License

This project is released under the [MIT License](LICENSE).