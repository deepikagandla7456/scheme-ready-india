# Scheme Record Format

This document describes the YAML format for scheme records. It does not define a working backend or data service. Each contribution must be supported by an official government source. Do not guess or invent missing details.

## Fields

| Field | Meaning |
| --- | --- |
| `scheme_name` | Official or commonly used name, as supported by the source. |
| `jurisdiction` | `central` or `state`. |
| `state` | State name for a state scheme; `null` for a central scheme. |
| `department` | Government department responsible, if the source identifies it. |
| `who_it_is_for` | Short description of the intended group, supported by the source. |
| `eligibility_conditions` | Eligibility conditions stated in the official source. |
| `required_documents` | Documents the official source says are required. |
| `common_rejection_reasons` | Reasons stated by an official source; use an empty list if no official source lists them. Do not infer reasons. |
| `official_source_url` | Link to the official government source. |
| `last_verified_date` | Date the linked source and recorded details were last checked, in `YYYY-MM-DD` format. |
| `status` | Record review state: `draft`, `verified`, `needs_review`, or `archived`. Use `verified` only after checking details against the official source. |

Use `null` or an empty list when information is not available, rather than inventing a value. Include no personal applicant data.
