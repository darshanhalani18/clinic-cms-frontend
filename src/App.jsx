import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout/Layout";
import Dashboard from "./pages/Dashboard";

import ClinicInfo from "./pages/Admin/ClinicInfo";
import UserList from "./pages/Admin/UserList";
import UserForm from "./pages/Admin/UserForm";

import BookAppointment from "./pages/Patient/BookAppointment";
import MyAppointments from "./pages/Patient/MyAppointments";
import AppointmentDetails from "./pages/Patient/AppointmentDetails";
import Prescriptions from "./pages/Patient/Prescriptions";
import Reports from "./pages/Patient/Reports";
import QueuePage from "./pages/Receptionist/QueuePage";
import DoctorQueue from "./pages/Doctor/DoctorQueue";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />

            <Route path="admin/clinic" element={<ClinicInfo />} />
            <Route path="admin/users" element={<UserList />} />
            <Route path="admin/create-user" element={<UserForm />} />

            <Route path="appointments" element={<MyAppointments />} />
            <Route path="appointments/book" element={<BookAppointment />} />
            <Route path="appointments/:id" element={<AppointmentDetails />} />
            <Route path="prescriptions" element={<Prescriptions />} />
            <Route path="reports" element={<Reports />} />

            <Route path="queue" element={<QueuePage />} />

            <Route path="doctor/queue" element={<DoctorQueue />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
