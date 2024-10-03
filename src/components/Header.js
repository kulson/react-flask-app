import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import { useUser } from "../contexts/UserProvider";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useFlash } from "../contexts/FlashProvider";

export default function Header() {
  const { logout } = useUser();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      setLoggedIn(true);
    }
  }, []);

  const flash = useFlash();
  const navigate = useNavigate();
  const location = useLocation();
  const logOut = async (ev) => {
    ev.preventDefault();
    const result = await logout();
    if (result === "fail") {
      flash("Nie można wylogować", "danger");
    } else if (result === "ok") {
      flash("Wylogowano Pomyślnie", "success");
      let next = "/";
      if (location.state && location.state.next) {
        next = location.state.next;
      }
      navigate(next);
    }
  };

  return (
    <Navbar sticky="top" className="Header">
      <Container>
        <Navbar.Brand>Zarabiaj Z Ubrań</Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link href="/">Strona Główna</Nav.Link>
          <Nav.Link href="/course">Kurs</Nav.Link>
          <Nav.Link href="/contact">Kontakt</Nav.Link>
          <Nav.Link href="/terms">Regulamin</Nav.Link>
          {loggedIn === false && <Nav.Link href="/login">Zaloguj się</Nav.Link>}
          {loggedIn === false && (
            <Nav.Link href="/register">Zarejestruj się</Nav.Link>
          )}
          {loggedIn === true && (
            <Nav.Link onClick={logOut} href="/">
              Wyloguj się
            </Nav.Link>
          )}
        </Nav>
      </Container>
    </Navbar>
  );
}
