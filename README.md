# ⛽ FuelFlow: Next-Gen Petrol Pump Management System

![FuelFlow Banner](https://images.unsplash.com/photo-1542396601-dca920e65d92?q=80&w=2000)

**FuelFlow** is a state-of-the-art, fully responsive, dual-themed web application designed to manage petrol pump operations, including sales, inventory, employees, and customer records. Built with a futuristic glassmorphism aesthetic and liquid-smooth animations, it delivers a premium user experience.

---

## ✨ Key Features

- **Futuristic UI & Liquid Animations**: Powered by `framer-motion`, every interaction and page transition is buttery smooth. Features a stunning animated landing page.
- **Dual Theme Support**: Seamlessly switch between **Dark Mode** (default) and **Light Mode** with preferences saved locally.
- **Dual-Access Security System**:
  - **Public Viewers**: Can view data freely but cannot modify anything.
  - **Administrators**: Secure login modal grants access to Edit/Delete actions and advanced features.
- **Robust CRUD Operations**: Safely manage records for Petrol Pumps, Owners, Tankers, Employees, Customers, Invoices, and Sales.
  - Implements **Safe Cascade Deletions**: Deleting a parent record cleanly handles/removes dependent relational data to prevent database constraint errors.
- **Advanced SQL Runner**: Dedicated terminal interface for admins to execute raw SQL queries directly against the database (protected feature).
- **Fully Responsive**: Flawless experience on desktop, tablet, and mobile devices with an off-canvas drawer sidebar.

---

## 🛠️ Technology Stack

### Frontend
- **React.js (v18)** - Component-based UI library
- **Vite** - Next-generation frontend tooling for ultra-fast builds
- **React Router (v6)** - Client-side routing
- **Framer Motion** - Production-ready animation library for React
- **Vanilla CSS3** - Custom glassmorphism, responsive media queries, and CSS variables for theming
- **Axios** - HTTP client for API requests

### Backend
- **Node.js & Express.js** - Fast, unopinionated backend framework
- **MySQL2 (Promise API)** - Database driver with connection pooling
- **CORS & Dotenv** - Middleware and environment configuration

### Database
- **MySQL (Relational DB)** - Normalized schema handling entities like `PetrolPump`, `Employee`, `Sales`, `Invoice`, etc.

---

## 🚀 Getting Started

### Prerequisites
Make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MySQL Server](https://dev.mysql.com/downloads/installer/)

### 1. Database Setup
1. Open your MySQL client (e.g., MySQL Workbench or CLI).
2. Ensure you have your `petrol_db` schema created.
3. The backend will automatically initialize the necessary `admin_users` table upon startup.

### 2. Backend Setup
Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory with your MySQL credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=petrol_db
DB_PORT=3306
PORT=5000
```

Start the backend server:
```bash
npm start
# 🚀 Server running on port 5000
```

### 3. Frontend Setup
Open a new terminal window, navigate to the frontend directory, and install dependencies:
```bash
cd frontend
npm install
```

Start the Vite development server:
```bash
npm run dev
```

The application will be running at **`http://localhost:5173`**.

---

## 🔐 Admin Credentials

To perform administrative actions (Add, Edit, Delete, or Run SQL Queries), use the "Admin Login" button on the sidebar or landing page.

- **Email**: `abcd@gmail.com`
- **Password**: `1234`

*(Note: These default credentials are automatically seeded into your database upon the first backend launch).*

---

## 📁 Project Structure

```text
PetrolPump/
├── backend/                  # Express.js Server
│   ├── routes/               # API endpoints (customer.js, sales.js, etc.)
│   ├── db.js                 # MySQL Connection Pool
│   ├── server.js             # Entry point & express setup
│   └── .env                  # Environment variables
│
├── frontend/                 # React UI
│   ├── src/
│   │   ├── components/       # Reusable UI (Sidebar, TableView, AnimatedPage)
│   │   ├── context/          # Global state (AuthContext, ThemeContext)
│   │   ├── pages/            # Route views (LandingPage, Dashboard, etc.)
│   │   ├── App.jsx           # Main routing and layout wrapper
│   │   ├── main.jsx          # React DOM entry
│   │   └── index.css         # Global styles & Dual-Theme CSS variables
│   ├── index.html
│   └── package.json
└── README.md
```

---

## 👨‍💻 Author

**Shreyas MK**  
*DBMS Project*

Developed to demonstrate advanced relational database concepts integrated with modern, responsive, and animated web development techniques.
