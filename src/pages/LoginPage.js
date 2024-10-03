import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import InputField from "../components/InputField";
import { useUser } from "../contexts/UserProvider";
import { useFlash } from "../contexts/FlashProvider";

export default function LoginPage() {
  const [formErrors, setFormErrors] = useState({});
  const emailField = useRef();
  const passwordField = useRef();
  const { login } = useUser();
  const flash = useFlash();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    emailField.current.focus();
  }, []);

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const email = emailField.current.value;
    const password = passwordField.current.value;

    const errors = {};
    if (!email) {
      errors.email = "Te pole nie może być puste";
    }
    if (!password) {
      errors.password = "Te pole nie może być puste";
    }
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }
    const result = await login(email, password);
    if (result === "fail") {
      flash("Niepoprawny adres email lub hasło", "danger");
    } else if (result === "ok") {
      flash("Zalogowano Pomyślnie", "success");
      let next = "/";
      if (location.state && location.state.next) {
        next = location.state.next;
      }
      navigate(next);
    }
  };
  return (
    <Form onSubmit={onSubmit}>
      <InputField
        name="email"
        label="Adres E-Mail"
        error={formErrors.email}
        fieldRef={emailField}
      />
      <InputField
        name="password"
        label="Hasło"
        type="password"
        error={formErrors.password}
        fieldRef={passwordField}
      />
      <Button variant="primary" type="submit">
        Dalej
      </Button>
      <p>
        <Link to="/reset-password-request"> Nie pamiętasz hasła ? </Link>
      </p>
      <p>
        <Link to="/register"> Nie masz konta ? </Link>
      </p>
    </Form>
  );
}
