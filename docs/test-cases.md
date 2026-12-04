# Test cases

Run these checks manually in a modern browser.

| ID | Scenario | Steps | Expected result |
|---|---|---|---|
| TC-01 | Create incident | Submit a valid incident form | New INC number appears in incident register |
| TC-02 | Required validation | Submit incident without caller | Browser prevents submission |
| TC-03 | Critical priority | Set impact 1 and urgency 1 | Priority shows P1 - Critical |
| TC-04 | High priority | Set impact 1 and urgency 2 | Priority shows P2 - High |
| TC-05 | Moderate priority | Set impact 2 and urgency 2 | Priority shows P3 - Moderate |
| TC-06 | Low priority | Set impact 3 and urgency 3 | Priority shows P4 - Low |
| TC-07 | Update incident | Change New to In Progress | Status changes and activity log is updated |
| TC-08 | Filter incidents | Search for caller or description | Only matching records appear |
| TC-09 | Submit access request | Complete required request fields | Request is created as Pending Approval |
| TC-10 | Approve access | Select Approve on pending request | Status changes to Approved and is logged |
| TC-11 | Reject access | Select Reject on pending request | Status changes to Rejected and is logged |
| TC-12 | Persistence | Refresh the browser | Changes remain in local storage |
| TC-13 | Reset | Select Reset demo and confirm | Original sample records return |

## Evidence to capture for GitHub

Capture screenshots of:
1. Dashboard with metric cards.
2. Incident register showing at least one P1/P2 and one resolved incident.
3. New incident form.
4. Access request approval decision.
5. Activity log after a status update and an approval decision.
