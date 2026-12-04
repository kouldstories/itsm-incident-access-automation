# How this prototype maps to a future ServiceNow PDI implementation

This document is a learning map, not evidence that the items below have already been configured in ServiceNow.

| Prototype feature | Possible ServiceNow implementation area |
|---|---|
| Incident register | Incident `[incident]` table and list/form |
| Impact and urgency priority | Platform priority calculation / configured lookup rules |
| Assignment group | Assignment group reference on task/incident |
| Incident status | Incident state field and lifecycle |
| Access request | Service Catalog catalog item / request workflow |
| Manager approval | Flow Designer approval action |
| Activity log | Platform activity stream and system audit history |
| Dashboard metrics | Reports and dashboards |
| Role restrictions | Roles and ACLs |

## Suggested PDI build sequence

1. Create a PDI and explore the out-of-box Incident table before creating custom tables.
2. Create test incidents and inspect fields, choices and reference relationships.
3. Configure a catalog item for application access requests.
4. Build a Flow Designer flow with manager approval.
5. Add appropriate roles and ACLs; test both authorised and unauthorised users.
6. Add reports for incident priority, state and assignment group.
7. Capture screenshots and document the configuration.
8. Export an update set if appropriate and include safe, non-sensitive project artifacts in the repository.

## Important

Use out-of-box capabilities where possible. Do not create a custom incident table just to imitate the standard platform. Never include credentials, personal data, customer data, company configuration exports or confidential employer material in a public repository.
