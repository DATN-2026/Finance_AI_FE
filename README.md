# Finance AI Frontend

A personal finance management application integrated with Artificial Intelligence (AI), built with modern technologies to provide a comprehensive and intelligent view of your financial status.

## 🚀 Key Features

- **Dashboard:** Real-time overview of balances, spending, and income with intuitive charts.
- **Transaction Management:** Record, categorize, and track income and expense history in detail.
- **Budgeting:** Plan monthly spending and track limits to ensure financial discipline.
- **Category Management:** Customize income and expense categories flexibly according to personal needs.
- **AI Assistant:** Integrated AI to analyze spending habits and provide smart financial advice.
- **Goal Tracking:** Set savings goals and monitor progress toward completion.
- **User Authentication:** Secure registration and login system to protect user data.

## 🛠 Technology Stack

- **Core:** React 18, Vite 5
- **Styling:** Tailwind CSS (Modern & Responsive Design)
- **Routing:** React Router DOM v6
- **Data Visualization:** Recharts
- **API Client:** Axios
- **Code Quality:** ESLint, Prettier

## 💻 Installation & Setup

### Prerequisites
- **Node.js:** v18.x or higher
- **npm:** v9.x or higher

### Steps

1. **Clone the project:**
   ```bash
   git clone <repository-url>
   cd Finance_AI_FE
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Configuration:**
   Create a `.env` file from the example:
   ```bash
   # Windows (PowerShell/CMD)
   copy .env.example .env
   
   # Linux/macOS
   cp .env.example .env
   ```
   Then, update `VITE_API_BASE_URL` to point to your Backend API address.

4. **Run development server:**
   ```bash
   npm run dev
   ```
   Access at: `http://localhost:5173`

## 📂 Project Structure

```text
src/
├── components/   # Shared UI components and Layouts
│   ├── common/   # Buttons, Cards, Inputs, etc.
│   └── layout/   # MainLayout, Sidebar, Navbar, etc.
├── pages/        # Main application pages (Dashboard, Login, Transactions, etc.)
├── services/     # Axios configuration and API service calls
├── routes/       # Application route definitions
├── context/      # Global state management (Auth, Theme, etc.)
├── assets/       # Images, icons, and static files
└── index.css     # Tailwind configuration and global styles
```

## 📜 Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the production bundle.
- `npm run lint`: Checks for syntax errors and code quality.
- `npm run format`: Automatically formats source code with Prettier.

---
*This project is developed to optimize personal finance management through technology.*
