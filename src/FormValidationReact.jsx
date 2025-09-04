import { useEffect, useState } from "react";

export const FormValidationReact = () => {
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
  });
  const [formErrors, setFormErrors] = useState({
    name: "",
    email: "",
  });

  const checkFormValidity = () => {
    localStorage.setItem("formData", JSON.stringify(formValues));
    const errors = { name: "", email: "" };
    if (!formValues.name) {
      errors.name = "Name is required";
    }
    if (!formValues.email) {
      errors.email = "Email is required";
    } else if (!formValues.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      errors.email = "Email is invalid";
    }
    setFormErrors(errors);
  };

  const submitForm = (e) => {
    e.preventDefault();
    checkFormValidity();
    if (Object.values(formErrors).every((error) => error == "")) {
      alert(`Name: ${formValues.name}, Email: ${formValues.email}`);
      setFormErrors({ name: "", email: "" });
      localStorage.removeItem("formData");
    }
  };

  return (
    <div>
      <h2>Form to Validate in React</h2>
      <form onSubmit={(e) => submitForm(e)}>
        <div>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={
              localStorage.getItem("formData")
                ? JSON.parse(localStorage.getItem("formData")).name
                : formValues.name
            }
            onChange={(e) =>
              setFormValues({ ...formValues, name: e.target.value })
            }
          />
        </div>
        <div>
          <label htmlFor="name">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            style={{ borderColor: formErrors.email ? "red" : "white" }}
            onError={(e) => (e.target.style.borderColor = "red")}
            required
            value={
              localStorage.getItem("formData")
                ? JSON.parse(localStorage.getItem("formData")).email
                : formValues.email
            }
            onChange={(e) => {
              setFormValues({ ...formValues, email: e.target.value });
              if (formErrors.email) checkFormValidity();
            }}
          />
          {formErrors.email && (
            <div style={{ color: "red" }}>{formErrors.email}</div>
          )}
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};
