import { BrowserRouter, Routes, Route } from "react-router-dom";

// =========================
// Public Layout
// =========================
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// =========================
// Admin Layout
// =========================
import AdminLayout from "./layouts/AdminLayout";

// =========================
// Public Pages
// =========================
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";

// =========================
// Admin Pages
// =========================
import AdminLogin from "./pages/admin/Login";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminCourses from "./pages/admin/Courses";
import AdminCategories from "./pages/admin/Categories";
import AdminUsers from "./pages/admin/Users";
import AdminOrders from "./pages/admin/Orders";
import AdminSettings from "./pages/admin/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =====================================================
            PUBLIC WEBSITE
        ====================================================== */}

        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
              <Footer />
            </>
          }
        />

        <Route
          path="/courses"
          element={
            <>
              <Navbar />
              <Courses />
              <Footer />
            </>
          }
        />

        <Route
          path="/courses/:id"
          element={
            <>
              <Navbar />
              <CourseDetails />
              <Footer />
            </>
          }
        />

        <Route
          path="/about"
          element={
            <>
              <Navbar />
              <About />
              <Footer />
            </>
          }
        />

        <Route
          path="/login"
          element={
            <>
              <Navbar />
              <Login />
              <Footer />
            </>
          }
        />

        <Route
          path="/register"
          element={
            <>
              <Navbar />
              <Register />
              <Footer />
            </>
          }
        />

        <Route
          path="/profile"
          element={
            <>
              <Navbar />
              <Profile />
              <Footer />
            </>
          }
        />

        {/* =====================================================
            ADMIN LOGIN
        ====================================================== */}

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* =====================================================
            ADMIN PANEL
            AdminLayout منفصل عن الموقع الأساسي
        ====================================================== */}

        <Route
          path="/admin"
          element={<AdminLayout />}
        >
          {/* /admin */}
          <Route
            index
            element={<AdminDashboard />}
          />

          {/* /admin/courses */}
          <Route
            path="courses"
            element={<AdminCourses />}
          />

          {/* /admin/categories */}
          <Route
            path="categories"
            element={<AdminCategories />}
          />

          {/* /admin/users */}
          <Route
            path="users"
            element={<AdminUsers />}
          />

          {/* /admin/orders */}
          <Route
            path="orders"
            element={<AdminOrders />}
          />

          {/* /admin/settings */}
          <Route
            path="settings"
            element={<AdminSettings />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;