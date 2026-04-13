# Zudio Sales Prediction System

A complete full-stack web application designed to predict sales profit for retail clothes, utilizing a Machine Learning model derived from real-world sales data in a Jupyter Notebook.

## Features

- **Authentication System:** Secure email/password registration and login with JWT tokens.
- **RESTful API:** FastAPI powers extremely fast routing and model serving.
- **Machine Learning Integration:** A Scikit-Learn `Pipeline` natively processes categorical inputs and performs inference via linear regression.
- **Beautiful Dashboard:** A clean, modern React dashboard utilizing TailwindCSS with aesthetic touches, responsive design, and instant prediction feedback.

## Tech Stack

- **Backend:** Python, FastAPI, SQLAlchemy, SQLite, passlib (bcrypt), PyJWT.
- **Machine Learning:** Scikit-Learn, Pandas, joblib.
- **Frontend:** React.js, Vite, Tailwind CSS, React Router DOM, Axios, Lucide React.

---

## Setup Instructions

### 1. Backend Setup

Ensure you have Python 3.9+ installed.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a Virtual Environment:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. **Train the Model:** This extracts logic and data from the parent directory and generated `model.pkl`.
   ```bash
   python train_model.py
   ```
5. Run the FastAPI Development Server:
   ```bash
   uvicorn app.main:app --reload
   ```
The API will be available at [http://127.0.0.1:8000](http://127.0.0.1:8000). You can visit `/docs` to see the Swagger UI.

### 2. Frontend Setup

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   npm install recharts lucide-react
   ```
3. Run the Vite Development Server:
   ```bash
   npm run dev
   ```
The frontend application will be running at [http://localhost:5173](http://localhost:5173).

---

## Database & User Management

This project uses **SQLite** by default for simplicity. The database is stored locally in the backend directory as `zudio.db` once the application starts.

### Viewing and Modifying the Database
To view or manually modify users in the database:
1. Download a GUI tool like [DB Browser for SQLite](https://sqlitebrowser.org/) or install an SQLite extension in VS Code.
2. Open the file `backend/zudio.db`.
3. You will see the `users` table containing `id`, `email`, and `hashed_password`.

### Adding Users & Default Credentials
On the first startup, the backend automatically generates a default test user so you can log in immediately without having to register:
- **Email:** `admin@example.com`
- **Password:** `admin`

If you would like to add more users:
- **Option 1 (Recommended):** Use the frontend Registration page (`http://localhost:5173/register`) or the API endpoint `POST /auth/register` (can be tested easily in Swagger UI at `http://127.0.0.1:8000/docs`). This ensures the password is appropriately hashed via bcrypt.
- **Option 2:** You cannot manually insert plain-text passwords into the SQLite database, as the backend will fail to verify them. Always use the API!

### Removing / Modifying Users
- You can manually delete any user record or modify their email address directly inside the `zudio.db` file using the DB GUI tool. Make sure to commit/write the changes.
- To completely reset the database and wipe all users, simply delete the `zudio.db` file and restart the FastAPI server (`uvicorn app.main:app...`). A fresh, empty database will initialize automatically.

---

## API Endpoints

- `POST /auth/register` - Register a new user (email, password).
- `POST /auth/login` - Login and get a JWT token.
- `POST /predict/` - Accepts prediction payload (Store, category, clothing_type, quantity, price) and returns `predicted_sales_profit` (Requires Bearer token).

## Future Improvements
- Migration to PostgreSQL for production environments.
- Expanding ML features such as tracking individual customer segment purchasing patterns (KMeans logic) inside the UI.
- Time-series predicting charts directly rendered inside the dashboard.
