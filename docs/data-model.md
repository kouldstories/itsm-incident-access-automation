# Data model

## Incident

| Field | Type | Description |
|---|---|---|
| id | String | Demo incident identifier, e.g. INC1004 |
| caller | String | Person reporting the issue |
| description | String | Short description |
| category | String | Access, Hardware, Software, Network or Email |
| impact | Number | 1 = High, 2 = Medium, 3 = Low |
| urgency | Number | 1 = High, 2 = Medium, 3 = Low |
| group | String | Assigned support group |
| status | String | New, In Progress, On Hold or Resolved |
| details | String | Additional issue context |
| qualityReview | String | Not reviewed, Meets standard or Follow-up required |
| createdAt | ISO date string | Record creation timestamp |

Priority is derived from impact and urgency; it is not stored as a separate field.

The quality review outcome is entered manually and recorded in the activity log. It is not an automated assessment.

## Access request

| Field | Type | Description |
|---|---|---|
| id | String | Demo request identifier, e.g. REQ2003 |
| employee | String | Requesting employee |
| application | String | Requested application |
| accessLevel | String | Read only, Standard user, Power user or Administrator |
| justification | String | Business reason |
| manager | String | Named approver in the demo |
| status | String | Pending Approval, Approved or Rejected |
| createdAt | ISO date string | Request creation timestamp |

## Activity entry

| Field | Type | Description |
|---|---|---|
| at | ISO date string | Time of action |
| action | String | Human-readable event |
| record | String | Incident/request/system identifier |

## Security note

This prototype has no identity verification or authorisation. Anyone with access to the browser can interact with the demo and modify local browser data. It must not be used to process real access requests or sensitive information.
