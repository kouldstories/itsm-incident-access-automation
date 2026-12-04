# ITSM Incident & Access Management Workflow Lab

A small, browser-based ITSM workflow simulator built with HTML, CSS and vanilla JavaScript. It demonstrates incident lifecycle tracking, impact/urgency-based prioritisation, service quality review outcomes, employee access request approvals and an activity log.

> **Important:** This is an independent learning prototype inspired by common ITSM workflows. It is **not** a ServiceNow instance, certified implementation, production service desk, or integration with any enterprise platform. No real employee or company data is used.

## Why this project exists

The project demonstrates concepts relevant to ITSM and ServiceNow support / junior administration roles:

- Incident record creation and lifecycle status updates
- Priority calculation from impact and urgency
- Assignment groups
- Indicative priority-based SLA targets
- Access request submission and manager approval
- Manual incident quality review outcomes with follow-up tracking
- Basic audit trail
- Dashboard metrics and filtering
- Browser persistence using `localStorage`

## Run locally

No build tools or dependencies are required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Use the sample records or create new incidents and access requests.
4. Changes are saved in the browser's local storage.
5. Select **Reset demo** to restore the sample data.

For a local web server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Business scenario

An organisation's employees report IT interruptions and request application access. The service desk needs a consistent way to record incidents, prioritise work, route tickets to support groups, track status and preserve a basic activity history. Access requests require a business justification and an approval decision before they are marked approved.

## Priority model used in this demo

The demo multiplies the numeric impact and urgency values:

| Impact | Urgency | Demo priority |
|---|---|---|
| 1 × 1 | Critical impact and urgency | P1 - Critical |
| Product ≤ 2 | High combined score | P2 - High |
| Product ≤ 4 | Moderate combined score | P3 - Moderate |
| Product > 4 | Lower combined score | P4 - Low |

This is a simplified teaching model, not a claim that every ServiceNow instance uses this exact priority matrix. Actual priority calculation should follow the organisation's configured impact/urgency matrix.

## Indicative SLA targets

The prototype displays the following conceptual targets in its design documentation:

- P1: 1 hour
- P2: 4 hours
- P3: 8 hours
- P4: 24 hours

These are illustrative values only. They are not configured timers or contractual SLA commitments in the current app.

## Project structure

```text
itsm-incident-access-automation/
├── index.html
├── styles.css
├── app.js
├── README.md
└── docs/
    ├── architecture.md
    ├── data-model.md
    ├── test-cases.md
    └── servicenow-mapping.md
```

## Technical concepts demonstrated

- JavaScript objects, arrays, functions and event listeners
- DOM updates and form handling
- Input validation using HTML form constraints
- Filtering and sorting records
- State persistence using `localStorage`
- Simple separation of presentation, styling and application logic

## Skills shown by the project

- ITSM operations: incident lifecycle, priority, assignment group and request approval concepts
- Service quality: record review outcomes and log follow-up decisions
- Front-end development: HTML, CSS and vanilla JavaScript
- Browser data persistence: `localStorage`
- ServiceNow learning: documentation maps prototype concepts to the Incident table, Service Catalog and Flow Designer

## Known limitations

- No authentication or role-based access control
- No server-side database
- No real email notifications
- No actual SLA timer or breach engine
- No integration with ServiceNow
- Approval decisions are simulated in the browser
- Quality review outcomes are selected manually; the app does not calculate an automated quality score
- Data is local to the browser and can be changed by the user

## Suggested next iteration

Rebuild the workflows in a ServiceNow Personal Developer Instance (PDI), then document the actual configuration and export appropriate update-set artifacts. The ServiceNow version should include the platform's own tables, forms, Business Rules, Flow Designer flows, ACLs and test evidence. Do not describe this browser prototype as a ServiceNow implementation.

## Resume wording (only after you understand and can demonstrate the code)

**ITSM Incident & Access Request Workflow Simulator | Personal Project**

- Built a browser-based ITSM workflow prototype using HTML, CSS and JavaScript to create and track incidents, calculate priority from impact and urgency, and manage incident status.
- Implemented a simulated employee application-access request and manager approval workflow with a basic activity log.
- Added dashboard metrics, record filtering and browser-based persistence using local storage.

Be transparent that this is a personal prototype, not a production deployment or ServiceNow implementation.
