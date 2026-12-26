 <div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=4F46E5&height=200&section=header&text=ClientFlow&fontSize=60&fontColor=ffffff&desc=Client%20Management%20System&descAlignY=62" width="100%" alt="ClientFlow — Client Management System" />

**Clients, projects, interactions and invoices, all managed right in your browser.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

[Features](#-features) • [How It Works](#-how-it-works) • [Quick Start](#-quick-start) • [Roadmap](#-roadmap)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 📊 Dashboard
Total and active clients, open projects, pipeline value, interactions, collected and pending revenue, and five latest projects.

</td>
<td width="50%" valign="top">

### 👥 Clients
Add, edit, delete and search clients, and filter them as Active, Lead or Inactive.

</td>
</tr>
<tr>
<td valign="top">

### 📁 Projects
Create projects with budget and deadline, then mark them completed.

</td>
<td valign="top">

### 💬 Interactions
Log calls, emails, meetings and notes against each client, and remove entries when needed.

</td>
</tr>
<tr>
<td valign="top">

### 🧾 Invoices
Create invoices, track Paid and Pending status and mark them as paid. Amounts are in ৳.

</td>
<td valign="top">

### 🎨 Experience
Light and dark themes, mobile-friendly layout, JSON backup and restore, and demo data reset.

</td>
</tr>
</table>

---

## 🔄 How It Works

```mermaid
flowchart LR
    A[👤 Add Client] --> B[💬 Log Interaction]
    A --> C[📁 Create Project]
    C --> D[✅ Complete]
    A --> E[🧾 Create Invoice]
    E --> F{Paid?}
    F -- Yes --> G[💰 Revenue]
    F -- No --> H[⏳ Pending]
```

---

## 🚀 Quick Start

No installation or build step is needed.

```bash
git clone https://github.com/queensinha3458-source/05.-Client-management-system-.git
cd 05.-Client-management-system-
```

Open `index.html` in a modern browser. Sample data is loaded on first run.

<details>
<summary><b>🌐 Deploy with GitHub Pages</b></summary>
<br>

1. Go to **Settings → Pages**.
2. Choose **Deploy from a branch**.
3. Select `main` and `/ (root)`, then click **Save**.

</details>

<details>
<summary><b>📁 Project Structure</b></summary>
<br>

| File         | Purpose                        |
|--------------|--------------------------------|
| `index.html` | Layout, views and modal        |
| `style.css`  | Themes and responsive styles   |
| `script.js`  | App logic, rendering, storage  |
| `README.md`  | Documentation                  |

</details>

<details>
<summary><b>⚠️ Known Limitations</b></summary>
<br>

- Data stays in the current browser (`localStorage`). Clearing site data removes it.
- There is no login or user role system.
- The theme choice resets on reload.
- Input and imported files are not sanitized, so only import backups you trust.
- Duplicate client IDs are not blocked.
- Invoice numbers are random, so they can repeat.
- Deleting a client leaves their projects, interactions and invoices behind.
- Dates are recorded in UTC, so they may differ from your local date.

</details>

---

## 🎯 Roadmap

- [ ] Sanitize user input and imported data
- [ ] Block duplicate client IDs
- [ ] Use sequential invoice numbers
- [ ] Handle linked records when deleting a client
- [ ] Add authentication, backend and database

---

<div align="center">

### 🤝 Contributions are welcome

Fork the repository, create a branch and open a pull request.

**Made by [queensinha3458-source](https://github.com/queensinha3458-source)**

⭐ Star this repository if you find it useful

</div>
