import { useState, useEffect, useRef } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import InputField from "../components/InputField";

export default function ResetPasswordPage() {
  const [formErrors, setFormErrors] = useState({});
  const passwordField = useRef();
  const password2Field = useRef();

  useEffect(() => {
    passwordField.current.focus();
  }, []);

  const onSubmit = (ev) => {
    ev.preventDefault();
    const password = passwordField.current.value;
    const password2 = password2Field.current.value;

    const errors = {};
    if (!password) {
      errors.password = "Te pole nie może być puste";
    }
    if (!password2) {
      errors.password2 = "Te pole nie może być puste";
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }
  };
  return (
    <Form onSubmit={onSubmit}>
      <InputField
        name="password"
        label="Hasło"
        error={formErrors.email}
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
