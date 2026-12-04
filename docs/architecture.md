# Architecture

## Overview

This is a client-side single-page prototype. It uses no server, framework, database or third-party JavaScript library.

```text
User
 |
 v
index.html (forms, navigation, dashboard containers)
 |
 v
app.js (state, validation, workflow rules, rendering)
 |                         |
 v                         v
localStorage             DOM
(persists demo state)    (tables, metrics, status badges)
 |
 v
styles.css (visual presentation)
```

## Main flows

### Incident flow

1. User enters caller, description, category, impact, urgency and assignment group.
2. The app validates required fields.
3. A unique demo incident number is generated.
4. Priority is calculated from impact and urgency.
5. The incident appears in the register and dashboard.
6. A user can change its status.
7. The action is written to the activity log.

### Access request flow

1. Employee submits application, access level, business justification and manager.
2. Request is created with `Pending Approval` status.
3. An approver selects Approve or Reject.
4. The request status changes and the decision is added to the activity log.

### Service quality review flow

1. A reviewer chooses an incident and records whether it meets the demo standard or needs follow-up.
2. The outcome is saved with the incident in browser storage.
3. The decision is added to the activity log.

The review outcome is a manual demonstration. The prototype does not inspect ticket content or assign an automated quality score.

## Design decisions

- Vanilla JavaScript keeps the project approachable for a learner revising programming fundamentals.
- `localStorage` avoids the need to configure a backend for the first iteration.
- Demo data is synthetic and contains no personal or employer-confidential information.
- Priority calculation is deliberately isolated in `priorityFor()` so the matrix can be changed and tested.
