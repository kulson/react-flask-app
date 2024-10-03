import { useState, useEffect, useRef } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import InputField from "../components/InputField";
import { useFlash } from "../contexts/FlashProvider";
import { useNavigate } from "react-router-dom";
import { useApi } from "../contexts/ApiProvider";

export default function RegistrationPage() {
  const [formErrors, setFormErrors] = useState({});
  const emailField = useRef();
  const passwordField = useRef();
  const password2Field = useRef();
  const flash = useFlash();

  const navigate = useNavigate();
  const api = useApi();

  useEffect(() => {
    emailField.current.focus();
  }, []);

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const email = emailField.current.value;
    const password = passwordField.current.value;
    const password2 = password2Field.current.value;

    const errors = {};
    if (!email) {
      errors.email = "Te pole nie może być puste";
    }
    if (!password) {
      errors.password = "Te pole nie może być puste";
    }
    if (!password2) {
      errors.password2 = "Te pole nie może być puste";
    }

    if (passwordField.current.value !== password2Field.current.value) {
      setFormErrors({ password2: "Hasła się nie zgadzają" });
    } else {
      const data = await api.post("/users", {
        email: emailField.current.value,
        password: passwordField.current.value,
      });
      if (!data.ok) {
        setFormErrors(data.body.errors.json);
      } else {
        setFormErrors({});
        flash("Twoje konto zostało pomyślnie zarejestronwane", "success");
        navigate("/login");
      }
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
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
      <InputField
        name="password2"
        label="Powtórz Hasło"
        type="password"
        error={formErrors.password}
        fieldRef={password2Field}
      />
      <Button variant="primary" type="submit">
        Dalej
      </Button>
    </Form>
  );
}
