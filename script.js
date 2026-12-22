// ClientFlow — LocalStorage Client Management System
const STORAGE_KEY = "clientflow_crm_data_v1";

function seedData() {
  const today = new Date().toISOString().slice(0, 10);
  return {
    clients: [
      { id: "c1", code: "CLT-101", name: "Arif Mahmud", company: "Dhaka Digital Ltd.", email: "arif@dhakadigital.example", phone: "01711-112233", status: "Active", notes: "Monthly retainer client" },
      { id: "c2", code: "CLT-102", name: "Nadia Chowdhury", company: "Bengal Mart", email: "nadia@bengalmart.example", phone: "01812-334455", status: "Lead", notes: "Requested e-commerce quote" },
      { id: "c3", code: "CLT-103", name: "Tariqul Islam", company: "Summit Builders", email: "tariq@summit.example", phone: "01913-556677", status: "Active", notes: "Priority support" }
    ],
    projects: [
      { id: "pr1", clientId: "c1", title: "Brand & Web Portal", budget: 85000, deadline: today, stage: "In Progress" },
      { id: "pr2", clientId: "c3", title: "CRM Dashboard Setup", budget: 60000, deadline: today, stage: "Completed" }
    ],
    interactions: [
      { id: "in1", clientId: "c1", type: "Meeting", summary: "Reviewed homepage wireframes & timeline", date: today },
      { id: "in2", clientId: "c2", type: "Call", summary: "Discussed product catalog requirements", date: today }
    ],
    invoices: [
      { id: "iv1", number: "INV-201", clientId: "c1", description: "Phase 1 Design Milestone", amount: 42500, status: "Paid" },
      { id: "iv2", clientId: "c3", description: "Deployment & Training", amount: 25000, status: "Pending" }
    ]
  };
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedData();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.clients) && Array.isArray(parsed.projects) && Array.isArray(parsed.interactions) && Array.isArray(parsed.invoices)) {
      return parsed;
    }
    return seedData();
  } catch {
    return seedData();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(msg) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function switchTab(tab) {
  document.querySelectorAll(".tab-section").forEach((s) => s.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
  document.getElementById("tab-" + tab)?.classList.add("active");
  document.querySelector(`.nav-btn[data-tab="${tab}"]`)?.classList.add("active");

  const titles = {
    dashboard: "Dashboard",
    clients: "Clients Directory",
    projects: "Projects Pipeline",
    interactions: "Client Interactions",
    invoices: "Invoices & Revenue"
  };
  document.getElementById("pageTitle").textContent = titles[tab] || "Dashboard";
  document.getElementById("sidebar").classList.remove("open");
}

function renderAll() {
  renderDashboard();
  renderClients();
  renderSelectors();
  renderProjects();
  renderInteractions();
  renderInvoices();
}

function renderDashboard() {
  const activeClients = state.clients.filter((c) => c.status === "Active").length;
  const activeProjects = state.projects.filter((p) => p.stage !== "Completed").length;
  const pipeline = state.projects.reduce((s, p) => s + Number(p.budget), 0);
  const paid = state.invoices.filter((i) => i.status === "Paid").reduce((s, i) => s + Number(i.amount), 0);
  const pending = state.invoices.filter((i) => i.status === "Pending").reduce((s, i) => s + Number(i.amount), 0);

  document.getElementById("statClients").textContent = state.clients.length;
  document.getElementById("statActiveClients").textContent = `${activeClients} active`;
  document.getElementById("statProjects").textContent = activeProjects;
  document.getElementById("statPipelineValue").textContent = `৳${pipeline.toLocaleString()} pipeline`;
  document.getElementById("statInteractions").textContent = state.interactions.length;
  document.getElementById("statPaidRevenue").textContent = `৳${paid.toLocaleString()}`;
  document.getElementById("statPendingRevenue").textContent = `৳${pending.toLocaleString()} pending`;

  const tbody = document.getElementById("recentProjectsBody");
  const recent = [...state.projects].reverse().slice(0, 5);
  if (!recent.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-cell">No projects yet.</td></tr>`;
    return;
  }
  tbody.innerHTML = recent.map((p) => {
    const cl = state.clients.find((x) => x.id === p.clientId);
    const cls = p.stage.toLowerCase().replace(/\s+/g, "-");
    return `
      <tr>
        <td><strong>${p.title}</strong></td>
        <td>${cl ? cl.company : "Deleted Client"}</td>
        <td>৳${Number(p.budget).toLocaleString()}</td>
        <td>${p.deadline}</td>
        <td><span class="badge badge-${cls}">${p.stage}</span></td>
      </tr>
    `;
  }).join("");
}

function renderClients() {
  const search = document.getElementById("clientSearch").value.toLowerCase();
  const statusFilter = document.getElementById("clientStatusFilter").value;
  const filtered = state.clients.filter((c) => {
    const matchStatus = statusFilter === "All" || c.status === statusFilter;
    const matchSearch =
      c.name.toLowerCase().includes(search) ||
      c.company.toLowerCase().includes(search) ||
      c.email.toLowerCase().includes(search) ||
      c.phone.toLowerCase().includes(search) ||
      c.code.toLowerCase().includes(search);
    return matchStatus && matchSearch;
  });

  const tbody = document.getElementById("clientsTableBody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-cell">No clients found.</td></tr>`;
    return;
  }
  tbody.innerHTML = filtered.map((c) => `
    <tr>
      <td>${c.code}</td>
      <td><strong>${c.name}</strong><br><span style="color:var(--muted);font-size:0.82rem;">${c.company}</span></td>
      <td>${c.email}</td>
      <td>${c.phone}</td>
      <td><span class="badge badge-${c.status.toLowerCase()}">${c.status}</span></td>
      <td class="actions-cell">
        <button class="btn btn-sm btn-outline" onclick="editClient('${c.id}')">Edit</button>
        <button class="btn btn-sm btn-danger-outline" onclick="deleteClient('${c.id}')">Delete</button>
      </td>
    </tr>
  `).join("");
}

function renderSelectors() {
  const opts = state.clients.map((c) => `<option value="${c.id}">${c.code} — ${c.company}</option>`).join("")
    || `<option value="">No clients</option>`;
  document.getElementById("projClientSelect").innerHTML = opts;
  document.getElementById("interClientSelect").innerHTML = opts;
  document.getElementById("invClientSelect").innerHTML = opts;
}

function renderProjects() {
  const tbody = document.getElementById("projectsTableBody");
  if (!state.projects.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-cell">No projects created.</td></tr>`;
    return;
  }
  tbody.innerHTML = [...state.projects].reverse().map((p) => {
    const cl = state.clients.find((x) => x.id === p.clientId);
    const cls = p.stage.toLowerCase().replace(/\s+/g, "-");
    return `
      <tr>
        <td><strong>${p.title}</strong></td>
        <td>${cl ? cl.company : "Deleted Client"}</td>
        <td>৳${Number(p.budget).toLocaleString()}</td>
        <td>${p.deadline}</td>
        <td><span class="badge badge-${cls}">${p.stage}</span></td>
        <td>
          ${p.stage !== "Completed"
            ? `<button class="btn btn-sm btn-primary" onclick="completeProject('${p.id}')">Complete</button>`
            : `<span style="color:var(--muted);font-size:0.82rem;">Done</span>`}
        </td>
      </tr>
    `;
  }).join("");
}

function renderInteractions() {
  const tbody = document.getElementById("interactionsTableBody");
  if (!state.interactions.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-cell">No interactions logged.</td></tr>`;
    return;
  }
  tbody.innerHTML = [...state.interactions].reverse().map((i) => {
    const cl = state.clients.find((x) => x.id === i.clientId);
    return `
      <tr>
        <td>${i.date}</td>
        <td><strong>${cl ? cl.company : "Deleted Client"}</strong></td>
        <td>${i.type}</td>
        <td>${i.summary}</td>
        <td><button class="btn btn-sm btn-danger-outline" onclick="deleteInteraction('${i.id}')">Remove</button></td>
      </tr>
    `;
  }).join("");
}

function renderInvoices() {
  const tbody = document.getElementById("invoicesTableBody");
  if (!state.invoices.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-cell">No invoices yet.</td></tr>`;
    return;
  }
  tbody.innerHTML = [...state.invoices].reverse().map((inv) => {
    const cl = state.clients.find((x) => x.id === inv.clientId);
    return `
      <tr>
        <td>${inv.number}</td>
        <td><strong>${cl ? cl.company : "Deleted Client"}</strong></td>
        <td>${inv.description}</td>
        <td>৳${Number(inv.amount).toLocaleString()}</td>
        <td><span class="badge badge-${inv.status.toLowerCase()}">${inv.status}</span></td>
        <td>
          ${inv.status === "Pending"
            ? `<button class="btn btn-sm btn-primary" onclick="markInvoicePaid('${inv.id}')">Mark Paid</button>`
            : `<span style="color:var(--muted);font-size:0.82rem;">Settled</span>`}
        </td>
      </tr>
    `;
  }).join("");
}

// Actions
window.editClient = (id) => {
  const c = state.clients.find((x) => x.id === id);
  if (!c) return;
  document.getElementById("clientModalTitle").textContent = "Edit Client";
  document.getElementById("clientDocIdInput").value = c.id;
  document.getElementById("clientCodeInput").value = c.code;
  document.getElementById("clientStatusInput").value = c.status;
  document.getElementById("clientNameInput").value = c.name;
  document.getElementById("clientCompanyInput").value = c.company;
  document.getElementById("clientEmailInput").value = c.email;
  document.getElementById("clientPhoneInput").value = c.phone;
  document.getElementById("clientNotesInput").value = c.notes || "";
  document.getElementById("clientModal").classList.add("open");
};

window.deleteClient = (id) => {
  if (!confirm("Delete this client?")) return;
  state.clients = state.clients.filter((c) => c.id !== id);
  saveState();
  renderAll();
  showToast("Client removed.");
};

window.completeProject = (id) => {
  const p = state.projects.find((x) => x.id === id);
  if (!p) return;
  p.stage = "Completed";
  saveState();
  renderAll();
  showToast("Project marked completed.");
};

window.deleteInteraction = (id) => {
  state.interactions = state.interactions.filter((i) => i.id !== id);
  saveState();
  renderAll();
  showToast("Interaction removed.");
};

window.markInvoicePaid = (id) => {
  const inv = state.invoices.find((x) => x.id === id);
  if (!inv) return;
  inv.status = "Paid";
  saveState();
  renderAll();
  showToast("Invoice marked Paid.");
};

// Events
document.querySelectorAll(".nav-btn").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
document.querySelectorAll("[data-goto]").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.goto)));
document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => document.getElementById(b.dataset.close).classList.remove("open")));
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));

function openAddClientModal() {
  document.getElementById("clientModalTitle").textContent = "Add Client";
  document.getElementById("clientForm").reset();
  document.getElementById("clientDocIdInput").value = "";
  document.getElementById("clientModal").classList.add("open");
}
document.getElementById("quickAddClientBtn").addEventListener("click", openAddClientModal);
document.getElementById("openAddClientModal").addEventListener("click", openAddClientModal);

document.getElementById("clientForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("clientDocIdInput").value;
  const record = {
    code: document.getElementById("clientCodeInput").value.trim(),
    status: document.getElementById("clientStatusInput").value,
    name: document.getElementById("clientNameInput").value.trim(),
    company: document.getElementById("clientCompanyInput").value.trim(),
    email: document.getElementById("clientEmailInput").value.trim(),
    phone: document.getElementById("clientPhoneInput").value.trim(),
    notes: document.getElementById("clientNotesInput").value.trim()
  };
  if (id) {
    Object.assign(state.clients.find((x) => x.id === id), record);
    showToast("Client updated.");
  } else {
    state.clients.push({ id: "c" + Date.now(), ...record });
    showToast("Client added.");
  }
  saveState();
  renderAll();
  document.getElementById("clientModal").classList.remove("open");
});

document.getElementById("projectForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const clientId = document.getElementById("projClientSelect").value;
  const title = document.getElementById("projTitleInput").value.trim();
  const budget = Math.max(0, Number(document.getElementById("projBudgetInput").value));
  const deadline = document.getElementById("projDeadlineInput").value;
  if (!clientId) return;

  state.projects.push({ id: "pr" + Date.now(), clientId, title, budget, deadline, stage: "In Progress" });
  e.target.reset();
  saveState();
  renderAll();
  showToast("Project added.");
});

document.getElementById("interactionForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const clientId = document.getElementById("interClientSelect").value;
  const type = document.getElementById("interTypeInput").value;
  const summary = document.getElementById("interSummaryInput").value.trim();
  if (!clientId) return;

  state.interactions.push({
    id: "in" + Date.now(),
    clientId,
    type,
    summary,
    date: new Date().toISOString().slice(0, 10)
  });
  e.target.reset();
  saveState();
  renderAll();
  showToast("Interaction logged.");
});

document.getElementById("invoiceForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const clientId = document.getElementById("invClientSelect").value;
  const description = document.getElementById("invDescInput").value.trim();
  const amount = Math.max(0, Number(document.getElementById("invAmountInput").value));
  if (!clientId) return;

  state.invoices.push({
    id: "iv" + Date.now(),
    number: "INV-" + Math.floor(1000 + Math.random() * 9000),
    clientId,
    description,
    amount,
    status: "Pending"
  });
  e.target.reset();
  saveState();
  renderAll();
  showToast("Invoice created.");
});

document.getElementById("clientSearch").addEventListener("input", renderClients);
document.getElementById("clientStatusFilter").addEventListener("change", renderClients);

document.getElementById("themeToggle").addEventListener("click", () => {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  document.getElementById("themeToggle").textContent = next === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
});

document.getElementById("resetDemoBtn").addEventListener("click", () => {
  if (!confirm("Reset all CRM data back to demo records?")) return;
  state = seedData();
  saveState();
  renderAll();
  showToast("Demo data restored.");
});

document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "clientflow-backup.json";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("importJsonInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (Array.isArray(parsed.clients) && Array.isArray(parsed.projects) && Array.isArray(parsed.interactions) && Array.isArray(parsed.invoices)) {
        state = parsed;
        saveState();
        renderAll();
        showToast("Backup imported successfully.");
      } else {
        showToast("Invalid JSON structure.");
      }
    } catch {
      showToast("Failed to parse JSON file.");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

renderAll();
