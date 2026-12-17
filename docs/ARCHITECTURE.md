# Architecture

SchemeReady India is designed as one connected system. Scheme reference information is the centre of the architecture and supports scheme discovery, eligibility guidance, document guidance, multilingual AI interaction, and answer evaluation.

```mermaid
flowchart LR
    Person[Person with a question]
    OfficialSources[Official government sources]
    References[(Scheme reference information)]
    Discovery[Scheme discovery]
    Eligibility[Eligibility guidance]
    Documents[Document guidance]
    AI[AI-generated answers in Indian languages]
    Evaluation[Answer evaluation]

    Person --> Discovery
    Person --> AI
    OfficialSources --> References
    References --> Discovery
    References --> Eligibility
    References --> Documents
    References --> AI
    AI -->|"answers"| Evaluation
    References -->|"checked against"| Evaluation
```

The person discovers a scheme and asks questions in an Indian language. Official government sources feed the scheme reference information. This reference information supports discovery, eligibility guidance, document guidance, and AI answers. Answer evaluation compares the AI answers with the scheme reference information.

## Scheme reference information

Scheme reference information records central and state scheme details with official source links and verification dates. It provides the shared evidence used by the guidance and evaluation workflows.

Contributors must not invent scheme details. They must mark missing or uncertain information and link to official government sources.

## Connected guidance capabilities

Scheme discovery uses references to help a person find relevant schemes. Eligibility guidance explains the conditions recorded in the references. Document guidance explains the documents associated with a scheme.

The system is designed to identify missing information before an application. It must not interpret missing details as confirmed eligibility or guarantee a benefit.

## Multilingual AI interaction

AI-generated guidance may support questions in Indian languages and Telugu-English code-mixed language. AI wording must be distinguished from official government information.

This repository documents the design direction. It does not contain an AI integration or a working guidance service.

## Answer evaluation

Answer evaluation compares AI-generated answers against scheme reference information. It checks accuracy, consistency, source support, and missing or unsupported claims.

Evaluation tests and results must remain separate from official scheme records. The repository does not claim that an answer is accurate without evaluation evidence.

## Boundaries

The system is not a government portal. It does not submit applications, approve eligibility, verify documents or government records, or receive official approval.
