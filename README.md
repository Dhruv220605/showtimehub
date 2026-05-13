# ShowtimeHub – Online Movie Ticket Booking Portal

ShowtimeHub is a full-stack web application for browsing movies, viewing showtimes, selecting seats, and booking tickets online. The platform provides a seamless, secure, and user-friendly experience for moviegoers and cinema administrators.

---

## 🚀 Features

- **User Registration & Login:** Secure authentication with JWT.
- **Browse Movies:** Search and filter movies.
- **Showtimes & Details:** View movie details, showtimes, and theaters.
- **Seat Selection:** Interactive seat map with different categories (Premium, Gold, Silver).
- **Booking & Payment:** Secure payment flow (mock) and confirmation.
- **User Dashboard:** View booking history and profile.
- **Admin Dashboard:** Manage movies, theaters, showtimes, and view analytics.

---

## 🛠️ Tech Stack

- **Frontend:** React.js, React Router DOM, Tailwind CSS, Framer Motion, Redux Toolkit, Axios.
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB Atlas (with Mongoose).
- **Authentication:** JWT (JSON Web Tokens) and bcryptjs.

---

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Dhruv220605/showtimehub.git
   cd showtimehub
   ```

2. **Install Backend Dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies:**
   ```bash
   cd ..
   npm install
   ```

4. **Environment Variables:**
   - In the `backend` directory, create a `.env` file (refer to `backend/.env.example`):
     ```env
     PORT=5000
     MONGO_URI=your_mongodb_connection_string
     JWT_SECRET=your_super_secret_key
     ```
   - In the root directory (frontend), create a `.env` file (refer to `.env.example`):
     ```env
     REACT_APP_API_URL=http://localhost:5000/api
     ```

5. **Run the Application:**
   - **Start the Backend Server:**
     ```bash
     cd backend
     npm run dev
     ```
   - **Start the Frontend Application:**
     Open a new terminal window in the root directory:
     ```bash
     npm start
     ```
   - Access the app at [http://localhost:3000](http://localhost:3000).

---

## 📋 Usage

- **User:** Register/login, browse movies, select showtime and seats, book tickets, complete payment, and view bookings in the dashboard.
- **Admin:** Set `role: 'admin'` for a user in the database to access the Admin Dashboard for managing the platform.

---

## 📄 License

This project is licensed under the MIT License.
