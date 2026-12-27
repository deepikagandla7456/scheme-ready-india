# SchemeReady India

> Making Indian government schemes easier to discover, check eligibility for, and understand document requirements before applying, while testing AI accuracy across Indian languages.

[Visit the website](https://scheme-ready-india.vercel.app/) · [GitHub repository](https://github.com/deepikagandla7456/scheme-ready-india)

## About SchemeReady India

SchemeReady India is an independent open-source project focused on making government scheme information easier to find and understand.

Its design brings together scheme discovery, eligibility guidance, document requirements, missing-information checks, multilingual AI guidance, and answer evaluation in one connected system.

Scheme reference information connects these areas and provides a common basis for comparing AI-generated answers.

See the [overview](docs/PROJECT_OVERVIEW.md) for more details.

## The problem

Government scheme information is spread across central and state sources. People may find it difficult to understand eligibility conditions, identify required documents, and determine what information they need before applying.

AI guidance can help explain information, but its answers need to be checked against reliable sources.

## Project goals

The project aims to:

- Make central and state government schemes easier to discover.
- Explain eligibility and document requirements using scheme reference information.
- Help identify information that may be missing.
- Support questions in Indian languages, including Telugu-English code-mixed language.
- Compare AI-generated answers against scheme references.
- Keep official sources visible and distinguish them from AI guidance.

## How the system is designed

Scheme reference information is intended to connect each part of the workflow:

1. **Scheme discovery:** The system is designed to help a person find relevant central and state government schemes.
2. **Eligibility and documents:** Reference information provides the basis for explaining scheme conditions and document requirements.
3. **Missing information:** The workflow aims to identify details that may need confirmation before applying.
4. **Multilingual guidance:** The design includes support for questions in Indian languages.
5. **Answer evaluation:** AI-generated answers are compared against scheme references for accuracy, consistency, and source support.

The system does not submit applications, contact government authorities, or verify government records.

## System architecture

Scheme reference information is at the centre of the architecture. Official government sources provide its evidence. The reference information is designed to support scheme discovery and guidance, while answer evaluation compares AI-generated answers against the same references.

See the [System Architecture](docs/ARCHITECTURE.md) for the design and diagram.

## Example user journey

The following example is fictional. It illustrates a possible interaction and does not describe real scheme rules or existing project functionality.

Ananya Sharma is exploring a fictional government scheme. She looks at a placeholder record containing source notes, eligibility questions, and a document list. One detail is marked as missing.

The example illustrates how she might ask in Telugu-English whether the placeholder list is complete. The example guidance distinguishes the reference information from AI-generated wording and reminds her to confirm details through an official government source.

No real scheme benefits, eligibility rules, deadlines, or document requirements are described here.

## Areas for contribution

Contributors can help improve different areas of the same project:

- **Scheme information:** Find official government sources and organize scheme information.
- **Eligibility and documents:** Structure scheme conditions and document requirements using official sources.
- **Multilingual AI evaluation:** Create fictional test cases and evaluation criteria for Indian languages.
- **Data and documentation:** Improve YAML formats, architecture notes, and contributor guides.
- **Website and accessibility:** Improve mobile layouts, keyboard navigation, and content clarity.
- **Technical design:** Research and document options for the system architecture.

### Good first contributions

- Fix a broken link or improve a website section.
- Review documentation and suggest clearer wording.
- Improve keyboard accessibility or mobile layouts.
- Review the scheme YAML template.
- Suggest a fictional AI answer test case with criteria for evaluating the answer.
- Identify an official source and suggest how its scheme information could be structured.

For larger changes, open an issue first to discuss the scope.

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

Backend and evaluation technologies describe the project's intended technical direction. They are not existing dependencies or working integrations of the static website. See the [format](docs/RULE_FORMAT.md) for the YAML files of the scheme records.

## Run locally

The repository website uses static HTML, CSS, and JavaScript. No build step is required.

**1. Clone the repository**

```bash
git clone https://github.com/deepikagandla7456/scheme-ready-india.git
cd scheme-ready-india
```

**2. Start a local server**

```bash
python -m http.server 8000
```

On Windows, use `py -m http.server 8000` if `python` is not available on your PATH.

**3. Open the website**

Visit [http://localhost:8000](http://localhost:8000).

Press `Ctrl+C` to stop the server.

## Project structure

```text
scheme-ready-india/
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

The YAML files provide templates and illustrative examples. They should not be treated as verified government scheme records or actual AI evaluation results.

## Contributing

Contributions from students, developers, researchers, and other interested contributors are welcome.

1. Explore the repository and check existing issues.
2. Discuss larger changes through an issue.
3. Fork the repository and create a separate branch.
4. Make your changes and check them locally.
5. Open a pull request with a clear description and relevant checks.

Read the [Contribution Guide](CONTRIBUTING.md) before submitting a contribution. Please also follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Privacy and responsible AI

- Use official government sources for scheme information.
- Do not invent eligibility rules, benefits, deadlines, or document requirements.
- Do not include Aadhaar numbers, bank details, passwords, credentials, or unnecessary personal information.
- Keep AI-generated guidance distinct from official government information.
- Do not present AI answers as validated without supporting evidence and an evaluation that has been run and reviewed.

For security concerns, follow the instructions in [SECURITY.md](SECURITY.md).

## Roadmap

The project focuses on four areas of development:

1. Project foundation and repository structure.
2. Scheme information and guidance workflows.
3. Multilingual AI guidance and answer evaluation.
4. Testing, language coverage, and expansion.

See the [detailed roadmap](docs/ROADMAP.md).

## Disclaimer

SchemeReady India is an independent open-source project. It is not affiliated with or endorsed by any government department or authority. It does not submit applications, verify government records, or guarantee eligibility or benefits. Always confirm scheme details through official government sources.

## License

Released under the [MIT License](LICENSE).
