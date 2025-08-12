import { colors } from "@/styles/colors";
import React from "react";

//TODO: make these a template and reuseable for all emails
interface JoinFormEmailProps {
  name: string;
  email: string;
  message: string;
}

const JoinFormEmail: React.FC<Readonly<JoinFormEmailProps>> = ({
  name,
  email,
  message,
}) => {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: colors.appBlack,
        color: "#fff",
        padding: "20px",
      }}
    >
      <div style={{ margin: "auto", maxWidth: "600px" }}>
        <img
          src="https://nysus.app/images/logo.png"
          alt="Nysus Logo"
          style={{ height: "60px", marginBottom: "20px" }}
        />

        <div style={{ marginTop: "24px" }}>
          <h1
            style={{ margin: "0 0 24px 0", fontSize: "24px", fontWeight: 600 }}
          >
            New Join Form Submission
          </h1>

          <div
            style={{
              backgroundColor: "#1a1a1a",
              padding: "16px",
              borderRadius: "8px",
              marginTop: "16px",
            }}
          >
            <p style={{ margin: "8px 0", fontSize: "16px" }}>
              <strong>Name:</strong> {name}
            </p>
            <p style={{ margin: "8px 0", fontSize: "16px" }}>
              <strong>Email:</strong> {email}
            </p>
            <p style={{ margin: "8px 0", fontSize: "16px" }}>
              <strong>Message:</strong>
              <br />
              {message}
            </p>
          </div>

          <p style={{ fontSize: "16px", marginTop: "24px" }}>
            Time: {new Date().toLocaleString()}
          </p>
        </div>

        <footer
          style={{ marginTop: "40px", fontSize: "14px", color: "#D9D9D9" }}
        >
          <p style={{ margin: "0" }}>Nysus Pro Admin Notification</p>
          <a
            style={{ color: "#D9D9D9", textDecoration: "none" }}
            href="https://www.nysus.app/"
          >
            www.nysus.app
          </a>
        </footer>
      </div>
    </div>
  );
};

export default JoinFormEmail;
