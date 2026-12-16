# Architecture

## Status

**IMPLEMENTED:** The static informational website, project documentation, contribution templates, and illustrative YAML formats are present. The website describes the project and planned modules; it does not provide scheme records or application features.

**PLANNED:** Scheme discovery, eligibility guidance, document explanations, and IndicEval evaluation workflows. No application logic, data service, real scheme records, or AI integration is implemented.

## Module relationship

SchemeReady is planned to organize structured scheme references. IndicEval is planned to use those references to check AI answers. The test cases and scheme record in this repository are illustrative formats, not real scheme data or completed evaluations. The implemented static website describes this planned relationship.

```mermaid
flowchart LR
    subgraph implemented["IMPLEMENTED"]
        Website[Static informational website]
        Docs[Project documentation]
        Website --> Docs
    end

    subgraph planned["PLANNED"]
        OfficialSources[Official government sources]
        SchemeData[SchemeReady scheme references]
        SchemeReady[SchemeReady: discovery and guidance]
        TestCases[IndicEval test cases and datasets]
        AIAnswers[AI answers under evaluation]
        IndicEval[IndicEval: answer evaluation]

        OfficialSources --> SchemeData
        SchemeData --> SchemeReady
        SchemeData --> TestCases
        AIAnswers --> IndicEval
        TestCases --> IndicEval
    end
```

## Planned responsibilities

- **SchemeReady:** Organize scheme information and provide clear explanations grounded in official sources.
- **IndicEval:** Define language-aware test cases and compare AI answers with SchemeReady references.
- **Shared reference:** Scheme data should include its official source and last verified date so evaluation cases can be traced to evidence.

These are planned responsibilities, not implemented product features. No evaluation has been run and no AI accuracy has been validated.

## Boundaries

SchemeReady India is not an official government platform. It does not approve applications or verify government records. Users must consult official sources for current requirements and application decisions.
