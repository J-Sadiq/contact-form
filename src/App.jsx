import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [queryType, setQueryType] = useState("");
  const [message, setMessage] = useState("");
  const [agreement, setAgreement] = useState(false);

  const [send, setSend] = useState(false);

  const [messageDetails, setMessageDetails] = useState({
    name: "",
    lastName: "",
    email: "",
    queryType: "",
    message: "",
    agreement: false,
  });

  const [errors, setErrors] = useState({});

  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (name.trim() === "") {
      newErrors.name = "This field is required";
    }

    if (lastName.trim() === "") {
      newErrors.lastName = "This field is required";
    }

    if (email.trim() === "") {
      newErrors.email = "This field is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (queryType === "") {
      newErrors.queryType = "Please select a query type";
    }

    if (message.trim() === "") {
      newErrors.message = "This field is required";
    }

    if (!agreement) {
      newErrors.agreement =
        "To submit this form, please consent to being contacted";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setSend(false);
      setSuccess(false);
      return;
    }

    const submittedData = {
      name,
      lastName,
      email,
      queryType,
      message,
      agreement,
    };

    setMessageDetails(submittedData);
    setSend(true);
    setSuccess(true);

    console.log(submittedData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1 id="title">Contact Us</h1>

      <div className="name-lastName">
        <div className="name-box box">
          <label htmlFor="name" className="block-label">
            Name *
          </label>

          <input
            type="text"
            id="name"
            name="name"
            className={`input ${errors.name ? "err" : ""}`}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />

          {errors.name && <p className="error-name error">{errors.name}</p>}
        </div>

        <div className="last-name-box box">
          <label htmlFor="last-name" className="block-label">
            Last Name *
          </label>

          <input
            type="text"
            id="last-name"
            name="last-name"
            className={`input ${errors.lastName ? "err" : ""}`}
            value={lastName}
            onChange={(e) => {
              setLastName(e.target.value);
            }}
          />

          {errors.lastName && (
            <p className="error-last-name error">{errors.lastName}</p>
          )}
        </div>
      </div>

      <div className="email-box box">
        <label htmlFor="email" className="block-label">
          Email Address *
        </label>

        <input
          type="email"
          id="email"
          name="email"
          className={`input ${errors.email ? "err" : ""}`}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />

        {errors.email && <p className="error-email error">{errors.email}</p>}
      </div>

      <div className="box">
        <label>Query Type *</label>

        <div className="query-box">
          <div className="radio-box">
            <input
              type="radio"
              id="general"
              name="type"
              value="General Enquiry"
              checked={queryType === "General Enquiry"}
              onChange={(e) => {
                setQueryType(e.target.value);
              }}
            />

            <label htmlFor="general">General Enquiry</label>
          </div>

          <div className="radio-box">
            <input
              type="radio"
              id="support"
              name="type"
              value="Support Request"
              checked={queryType === "Support Request"}
              onChange={(e) => {
                setQueryType(e.target.value);
              }}
            />

            <label htmlFor="support">Support Request</label>
          </div>
        </div>

        {errors.queryType && (
          <p className="error-query error">{errors.queryType}</p>
        )}
      </div>

      <div className="message-box box">
        <label htmlFor="message" className="block-label">
          Message *
        </label>

        <textarea
          name="message"
          id="message"
          className={errors.message ? "err" : ""}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
          }}
        ></textarea>

        {errors.message && (
          <p className="error-message error">{errors.message}</p>
        )}
      </div>

      <div className="check-box">
        <input
          type="checkbox"
          name="agreement"
          id="agreement"
          checked={agreement}
          onChange={(e) => {
            setAgreement(e.target.checked);
          }}
        />

        <label htmlFor="agreement">
          I consent to being contacted by the team *
        </label>

        {errors.agreement && <p className="error">{errors.agreement}</p>}
      </div>

      <button type="submit" className="btn-submit">
        Submit
      </button>

      {success && send && (
        <p className="success-message">Message sent successfully!</p>
      )}
    </form>
  );
}
