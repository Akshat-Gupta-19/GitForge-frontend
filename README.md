# GitForge Frontend

The frontend application for **GitForge**, a GitHub-inspired repository management and version control platform.

Built with React and Vite, the frontend provides the user-facing interface for interacting with GitForge's repository, authentication, and backend services.

## 🔗 Related Repository

* **Frontend:** https://github.com/Akshat-Gupta-19/GitForge-frontend
* **Backend:** https://github.com/Akshat-Gupta-19/GitForge-backend

---

## 🚀 Features

* React-based user interface
* Client-side routing with React Router
* REST API communication using Axios
* Repository management interface
* Authentication interface
* User profile interface
* Repository browsing interface
* GitForge backend integration
* Responsive UI components
* GitHub-inspired design using Primer React/CSS

---

## 🛠️ Tech Stack

* React.js
* Vite
* React Router
* Axios
* Primer React
* Primer CSS
* JavaScript
* ESLint
* Vitest

---

## 🏗️ Project Structure

```text
GitForge-frontend/
│
├── public/
│
├── src/
│   ├── assets/
│   └── ...
│
├── index.html
├── index.css
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/Akshat-Gupta-19/GitForge-frontend.git
```

Move into the project:

```bash
cd GitForge-frontend
```

Install dependencies:

```bash
npm install
```

---

## ▶️ Development

Start the Vite development server:

```bash
npm run dev
```

The application will be available at the local URL shown by Vite.

---

## 🏭 Production Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 🧪 Testing

Run the test suite using:

```bash
npm test
```

---

## 🔌 Backend Integration

The frontend communicates with the GitForge backend through REST APIs.

```text
┌─────────────────────┐
│   GitForge Frontend │
│       React         │
└──────────┬──────────┘
           │
           │ HTTP / REST API
           ▼
┌─────────────────────┐
│   GitForge Backend  │
│ Node.js + Express   │
└──────────┬──────────┘
           │
      ┌────┴────┐
      ▼         ▼
  MongoDB      AWS S3
```

---

## 🎨 UI

The frontend uses GitHub's **Primer React/CSS** ecosystem to build a GitHub-inspired interface and reusable UI components.

---

## 🔮 Future Improvements

* Advanced repository file explorer
* Commit history visualization
* Code diff viewer
* Pull request interface
* Issue management UI
* Branch management
* Repository search improvements
* Real-time collaboration features

---

## 👨‍💻 Author

**Akshat Gupta**

GitHub:
https://github.com/Akshat-Gupta-19

---

## 📄 License

This project is currently released under the ISC License.
