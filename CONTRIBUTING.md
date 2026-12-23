# Contributing to SchemeReady India

Thank you for helping improve SchemeReady India. This project helps people find and understand Indian government schemes. It is an independent open-source project, not a government website, and it does not submit applications or verify government records.

New to contributing? Follow the steps below in order. If you are unsure what to work on, start by reporting a bug or suggesting an improvement in a GitHub issue.

## Before you start

1. Read the [project overview](README.md) to understand what the project does.
2. Read the [Code of Conduct](CODE_OF_CONDUCT.md).
3. For a larger change, open an issue first and discuss the scope before writing code.
4. Keep your contribution focused. Ask in the issue if you are not sure a change fits the project.

## Make a contribution

### 1. Fork and clone the repository

Click **Fork** on GitHub, then clone your fork.

```bash
git clone https://github.com/deepikagandla7456/scheme-ready-india.git
cd scheme-ready-india
```

### 2. Create a branch

Create a separate branch for your change:

```bash
git checkout -b docs/describe-your-change
```

Use a short name that describes the work, such as `fix/mobile-layout` or `data/check-scheme-source`.

### 3. Run the website locally (for website changes)

This is a static HTML, CSS, and JavaScript project. You do not need to install npm packages or start a backend.

With Python installed, run:

```bash
python -m http.server 8000
```

On Windows, use `py -m http.server 8000` if `python` does not work. Open http://localhost:8000 in your browser. Stop the server with `Ctrl+C`.

### 4. Make and check your change

- Follow the existing project structure and keep the change focused.
- For scheme information, use an official government source and include its URL and the date you checked it.
- Do not guess scheme details, eligibility, benefits, deadlines, or document requirements. Mark unavailable information clearly.
- Use fictional examples and placeholders only. Never add Aadhaar numbers, bank details, passwords, or other personal information.
- For AI answer test cases, include the language, question, expected answer criteria, and evaluation category. Test cases describe expectations; they do not prove that an evaluation ran or that AI accuracy is validated.
- Check your work locally. For website changes, review the page in a browser at desktop and mobile sizes. Also check links, Markdown rendering, relative website paths, YAML syntax, and JavaScript syntax as relevant.
- Keep the existing static HTML, CSS, and vanilla JavaScript approach.

### 5. Commit and push your branch

Use a short, clear commit message. Conventional prefixes are encouraged:

- `fix:` for bug fixes
- `feat:` for new features
- `docs:` for documentation changes
- `style:` for visual or formatting changes
- `refactor:` for code restructuring

For example:

```bash
git add .
git commit -m "docs: clarify contribution steps"
git push origin docs/describe-your-change
```

### 6. Open a pull request

On GitHub, open a pull request from your branch to this repository's default branch. Explain what changed and why, link the related issue if there is one, and complete the checklist in the pull request description.

## Contribution-specific guidance

### Scheme data

Use the existing [scheme YAML template](data/schemes/_template.yaml) and follow the [scheme record format](docs/RULE_FORMAT.md). Every scheme detail must be supported by an official government source. Do not infer missing facts or include personal applicant data. Use `verified` only after checking the record against its official source.

### AI answer test cases

Test cases may cover Indian languages and Telugu-English code-mixed questions. Use fictional people and placeholder scheme details. Expected criteria should reward answers that stay within the supplied reference information and say when evidence is missing.

## Reporting issues

Open a GitHub issue with a clear description. For bugs, include steps to reproduce and relevant browser or operating-system details. Do not include private or personal information. Use the repository's issue templates when they fit your report.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
