import { useState } from "react";

export default function App() {
  const [messageDetails, setMessageDetails] = useState({
    name: "",
    lastName: "",
    email: "",
    queryType: "",
    message: "",
    aggrement: false,
  });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (messageDetails.name === "") {
          document.querySelector(".error-name").style.display = "block";
          document.querySelector("#name").classList.add("err");
        }
        if (messageDetails.lastName === "") {
          document.querySelector(".error-last-name").style.display = "block";
          document.querySelector("#last-name").classList.add("err");
        }
        if (messageDetails.email === "") {
          document.querySelector(".error-email").style.display = "block";
          document.querySelector("#email").classList.add("err");
        }
        if (messageDetails.queryType === "") {
          document.querySelector(".error-query").style.display = "block";
        }
        if (messageDetails.message === "") {
          document.querySelector(".error-message").style.display = "block";
          document.querySelector("#message").classList.add("err");
        }
      }}
    >
      <h1 id="title">Contact Us</h1>
      <div className="name-lastName">
        <div className="name-box box">
          <label htmlFor="name" className="block-label">
            Name *
          </label>
          <input type="text" id="name" name="name" className="input" />
          <p className="error-name error">This field is required</p>
        </div>
        <div className="last-name-box box">
          <label htmlFor="last-name" className="block-label">
            Last Name *
          </label>
          <input
            type="text"
            id="last-name"
            name="last-name"
            className="input"
          />
          <p className="error-last-name error">This field is required</p>
        </div>
      </div>
      <div className="email-box box">
        <label htmlFor="email" className="block-label">
          Email Address *
        </label>
        <input type="email" id="email" name="email" className="input" />
        <p className="error-email error">Please Enter a valid email address</p>
      </div>

      <div className="box">
        <label htmlFor="">Query Type *</label>
        <div className="query-box">
          <div className="radio-box">
            <input type="radio" id="general" name="type" />
            <label htmlFor="general">General Enquiry</label>
          </div>
          <div className="radio-box">
            <input type="radio" id="support" name="type" />
            <label htmlFor="support">Support Request</label>
          </div>
        </div>
        <p className="error-query error">Please select a query type</p>
      </div>
      <div className="message-box box">
        <label htmlFor="message" className="block-label">
          Message *
        </label>
        <textarea name="message" id="message"></textarea>
        <p className="error-message error">This field is required</p>
      </div>
      <div className="check-box">
        <input type="checkbox" name="aggrement" id="aggrement" />
        <label htmlFor="aggrement">
          I consent to being contacted by the team *
        </label>
      </div>
      <button type="submit" className="btn-submit">
        Submit
      </button>
    </form>
  );
}
