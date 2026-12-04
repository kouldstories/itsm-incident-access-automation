const STORAGE_KEY = "itsm-workflow-lab-v1";

const initialState = {
  incidents: [
    {id:"INC1001",caller:"Aditi Sharma",description:"Unable to access finance application",category:"Access",impact:1,urgency:1,group:"Identity & Access",status:"In Progress",details:"Finance team unable to open the monthly close application.",qualityReview:"Follow-up required",createdAt:"2026-11-30T08:30:00.000Z"},
    {id:"INC1002",caller:"Rohan Mehta",description:"Laptop battery not charging",category:"Hardware",impact:2,urgency:2,group:"Infrastructure",status:"New",details:"Laptop battery drains even when connected to power.",qualityReview:"Not reviewed",createdAt:"2026-11-30T09:15:00.000Z"},
    {id:"INC1003",caller:"Meera Nair",description:"Email client intermittently disconnects",category:"Email",impact:2,urgency:3,group:"Service Desk",status:"Resolved",details:"Email profile was refreshed and connectivity restored.",qualityReview:"Meets standard",createdAt:"2026-11-29T11:00:00.000Z"}
  ],
  accessRequests: [
    {id:"REQ2001",employee:"Karan Malhotra",application:"Finance Portal",accessLevel:"Standard user",justification:"Required for monthly invoice reconciliation.",manager:"Neha Kapoor",status:"Pending Approval",createdAt:"2026-11-30T07:00:00.000Z"},
    {id:"REQ2002",employee:"Sana Ali",application:"CRM",accessLevel:"Read only",justification:"Needs to review customer account history.",manager:"Vikram Rao",status:"Approved",createdAt:"2026-11-28T10:30:00.000Z"}
  ],
  audit: [{at:new Date().toISOString(),action:"Demo environment initialised",record:"SYSTEM"}],
  nextIncident:1004,
  nextRequest:2003
};

let state = loadState();

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : structuredClone(initialState);
  } catch {
    return structuredClone(initialState);
  }
}
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function escapeHtml(value="") {
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function priorityFor(impact, urgency) {
  const score = Number(impact) * Number(urgency);
  if (score <= 1) return "P1 - Critical";
  if (score <= 2) return "P2 - High";
  if (score <= 4) return "P3 - Moderate";
  return "P4 - Low";
}
function slaHours(priority) {
  return {"P1 - Critical":1,"P2 - High":4,"P3 - Moderate":8,"P4 - Low":24}[priority];
}
function statusClass(status) {
  return ({
    "New":"status-new","In Progress":"status-progress","On Hold":"status-hold",
    "Resolved":"status-resolved","Pending Approval":"status-pending",
    "Approved":"status-approved","Rejected":"status-rejected"
  })[status] || "status-new";
}
function priorityClass(priority) {
  return priority.startsWith("P1")?"p1":priority.startsWith("P2")?"p2":priority.startsWith("P3")?"p3":"p4";
}
function addAudit(action, record) {
  state.audit.unshift({at:new Date().toISOString(),action,record});
  saveState();
}
function toast(message) {
  const node=document.getElementById("toast");
  node.textContent=message; node.classList.add("show");
  setTimeout(()=>node.classList.remove("show"),2400);
}
function formatDate(value) {
  return new Date(value).toLocaleString([], {day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"});
}
function render() {
  renderDashboard(); renderIncidents(); renderAccess(); renderQuality(); renderAudit();
}
function renderDashboard() {
  const open=state.incidents.filter(x=>!["Resolved"].includes(x.status));
  const high=open.filter(x=>["P1 - Critical","P2 - High"].includes(priorityFor(x.impact,x.urgency)));
  document.getElementById("metricOpen").textContent=open.length;
  document.getElementById("metricHigh").textContent=high.length;
  document.getElementById("metricPending").textContent=state.accessRequests.filter(x=>x.status==="Pending Approval").length;
  document.getElementById("metricResolved").textContent=state.incidents.filter(x=>x.status==="Resolved").length;
  const recent=state.incidents.slice().sort((a,b)=>b.createdAt.localeCompare(a.createdAt)).slice(0,5);
  document.getElementById("recentIncidents").innerHTML=recent.length?incidentTable(recent,false):'<div class="empty">No incidents yet.</div>';
  const counts=["P1 - Critical","P2 - High","P3 - Moderate","P4 - Low"].map(p=>({p,n:state.incidents.filter(x=>priorityFor(x.impact,x.urgency)===p).length}));
  const max=Math.max(1,...counts.map(x=>x.n));
  document.getElementById("priorityBreakdown").innerHTML=counts.map(x=>`<div class="priority-row"><strong>${x.p.split(" - ")[0]}</strong><div class="bar"><span style="width:${x.n/max*100}%"></span></div><span>${x.n}</span></div>`).join("");
}
function incidentTable(items, showActions=true) {
  return `<table><thead><tr><th>Number</th><th>Short description</th><th>Priority</th><th>Group</th><th>Status</th>${showActions?"<th>Update</th>":""}</tr></thead><tbody>${items.map(x=>{
    const p=priorityFor(x.impact,x.urgency);
    return `<tr><td class="record">${x.id}</td><td>${escapeHtml(x.description)}<br><small class="muted">${escapeHtml(x.caller)}</small></td><td><span class="priority ${priorityClass(p)}">${p}</span></td><td>${escapeHtml(x.group)}</td><td><span class="status ${statusClass(x.status)}">${x.status}</span></td>${showActions?`<td><select class="action-select" data-incident-status="${x.id}">${["New","In Progress","On Hold","Resolved"].map(s=>`<option ${s===x.status?"selected":""}>${s}</option>`).join("")}</select></td>`:""}</tr>`;
  }).join("")}</tbody></table>`;
}
function renderIncidents() {
  const q=(document.getElementById("incidentSearch")?.value||"").toLowerCase();
  const status=document.getElementById("incidentStatusFilter")?.value||"";
  const priority=document.getElementById("incidentPriorityFilter")?.value||"";
  const items=state.incidents.filter(x=>{
    const match=[x.id,x.caller,x.description].join(" ").toLowerCase().includes(q);
    return match&&(!status||x.status===status)&&(!priority||priorityFor(x.impact,x.urgency)===priority);
  }).sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
  document.getElementById("incidentTable").innerHTML=items.length?incidentTable(items):'<div class="empty">No incidents match these filters.</div>';
}
function renderAccess() {
  const rows=state.accessRequests.slice().sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
  document.getElementById("accessTable").innerHTML=rows.length?`<table><thead><tr><th>Request</th><th>Employee</th><th>Application</th><th>Access level</th><th>Approver</th><th>Status</th><th>Decision</th></tr></thead><tbody>${rows.map(x=>`<tr><td class="record">${x.id}</td><td>${escapeHtml(x.employee)}</td><td>${escapeHtml(x.application)}</td><td>${escapeHtml(x.accessLevel)}</td><td>${escapeHtml(x.manager)}</td><td><span class="status ${statusClass(x.status)}">${x.status}</span></td><td>${x.status==="Pending Approval"?`<button class="text-button" data-access-decision="${x.id}" data-decision="Approved">Approve</button> · <button class="text-button" data-access-decision="${x.id}" data-decision="Rejected">Reject</button>`:"—"}</td></tr>`).join("")}</tbody></table>`:'<div class="empty">No access requests yet.</div>';
}
function renderQuality() {
  const rows=state.incidents.slice().sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
  document.getElementById("qualityTable").innerHTML=rows.length?`<table><thead><tr><th>Incident</th><th>Short description</th><th>Priority</th><th>Status</th><th>Review outcome</th></tr></thead><tbody>${rows.map(x=>{
    const review=x.qualityReview||"Not reviewed";
    const p=priorityFor(x.impact,x.urgency);
    return `<tr><td class="record">${x.id}</td><td>${escapeHtml(x.description)}</td><td><span class="priority ${priorityClass(p)}">${p}</span></td><td><span class="status ${statusClass(x.status)}">${x.status}</span></td><td><select class="action-select" data-quality-review="${x.id}">${["Not reviewed","Meets standard","Follow-up required"].map(s=>`<option ${s===review?"selected":""}>${s}</option>`).join("")}</select></td></tr>`;
  }).join("")}</tbody></table>`:'<div class="empty">Create an incident to begin a quality review.</div>';
}
function renderAudit() {
  document.getElementById("auditTable").innerHTML=state.audit.length?`<table><thead><tr><th>Time</th><th>Action</th><th>Record</th></tr></thead><tbody>${state.audit.map(x=>`<tr><td class="audit-time">${formatDate(x.at)}</td><td>${escapeHtml(x.action)}</td><td class="record">${escapeHtml(x.record)}</td></tr>`).join("")}</tbody></table>`:'<div class="empty">No activity recorded.</div>';
}
function openModal(id){document.getElementById(id).showModal();}
function closeModals(){document.querySelectorAll("dialog").forEach(x=>x.close());}
document.addEventListener("click",event=>{
  const tab=event.target.closest("[data-view]");
  if(tab){switchView(tab.dataset.view);return;}
  const switcher=event.target.closest("[data-switch-view]");
  if(switcher){switchView(switcher.dataset.switchView);return;}
  const opener=event.target.closest("[data-open-modal]");
  if(opener){openModal(opener.dataset.openModal);return;}
  if(event.target.closest("[data-close-modal]")){closeModals();return;}
  const decision=event.target.closest("[data-access-decision]");
  if(decision){
    const item=state.accessRequests.find(x=>x.id===decision.dataset.accessDecision);
    if(item&&item.status==="Pending Approval"){
      item.status=decision.dataset.decision;
      addAudit(`Access request ${item.status.toLowerCase()}`,item.id);
      render();toast(`${item.id} ${item.status.toLowerCase()}.`);
    }
  }
});
function switchView(name){
  document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x.dataset.view===name));
  document.querySelectorAll(".view").forEach(x=>x.classList.add("hidden"));
  document.getElementById(name+"View").classList.remove("hidden");
}
document.getElementById("incidentForm").addEventListener("submit",event=>{
  event.preventDefault();
  const data=Object.fromEntries(new FormData(event.currentTarget).entries());
  const id="INC"+state.nextIncident++;
  const item={id,caller:data.caller,description:data.description,category:data.category,impact:Number(data.impact),urgency:Number(data.urgency),group:data.group,status:"New",details:data.details,qualityReview:"Not reviewed",createdAt:new Date().toISOString()};
  state.incidents.unshift(item);
  addAudit("Incident created",id); event.currentTarget.reset();closeModals();render();toast(`${id} created.`);
});
document.getElementById("accessForm").addEventListener("submit",event=>{
  event.preventDefault();
  const data=Object.fromEntries(new FormData(event.currentTarget).entries());
  const id="REQ"+state.nextRequest++;
  state.accessRequests.unshift({id,...data,status:"Pending Approval",createdAt:new Date().toISOString()});
  addAudit("Access request submitted for approval",id);
  event.currentTarget.reset();closeModals();render();toast(`${id} submitted for approval.`);
});
document.addEventListener("change",event=>{
  const statusSelect=event.target.closest("[data-incident-status]");
  if(statusSelect){
    const item=state.incidents.find(x=>x.id===statusSelect.dataset.incidentStatus);
    if(item&&item.status!==statusSelect.value){item.status=statusSelect.value;addAudit(`Incident status changed to ${item.status}`,item.id);render();toast(`${item.id} updated.`);}
  }
  const qualitySelect=event.target.closest("[data-quality-review]");
  if(qualitySelect){
    const item=state.incidents.find(x=>x.id===qualitySelect.dataset.qualityReview);
    if(item&&(item.qualityReview||"Not reviewed")!==qualitySelect.value){item.qualityReview=qualitySelect.value;addAudit(`Incident quality review: ${item.qualityReview}`,item.id);render();toast(`${item.id} review updated.`);}
  }
});
["incidentSearch","incidentStatusFilter","incidentPriorityFilter"].forEach(id=>document.getElementById(id).addEventListener("input",renderIncidents));
document.getElementById("resetDemo").addEventListener("click",()=>{
  if(confirm("Reset all demo changes and restore sample records?")){
    state=structuredClone(initialState);saveState();render();toast("Demo data reset.");
  }
});
saveState();render();
