import Container from "react-bootstrap/Container";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import FlashProvider from "./contexts/FlashProvider";
import ApiProvider from "./contexts/ApiProvider";
import UserProvider from "./contexts/UserProvider";
import PaymentProvider from "./contexts/PaymentProvider";
import Header from "./components/Header";
import Body from "./components/Body";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import RegistrationPage from "./pages/RegistrationPage";
import CoursePage from "./pages/CoursePage";
import ContactPage from "./pages/ContactPage";
import TermsPage from "./pages/TermsPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import PrivateRoute from "./components/PrivateRoute";
import PublicRoute from "./components/PublicRoute";
import CourseRoute from "./components/CourseRoute";

export default function App() {
  return (
    <Container fluid className="App">
      <BrowserRouter>
        <FlashProvider>
          <ApiProvider>
            <UserProvider>
              <PaymentProvider>
                <Header />
                <Body>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route
                      path="/course"
                      element={
                        <CourseRoute>
                          <CoursePage />
                        </CourseRoute>
                      }
                    />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/terms" element={<TermsPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegistrationPage />} />
                    <Route
                      path="/reset-password-request"
                      element={<ResetPasswordPage />}
                    />
                    <Route path="*" element={<Navigate to="/" />} />
                  </Routes>
                </Body>
              </PaymentProvider>
            </UserProvider>
          </ApiProvider>
        </FlashProvider>
      </BrowserRouter>
    </Container>
  );
}
