import { colors } from "@/styles/colors";
import React from "react";

interface WaitListEmailProps {
  email: string;
}

export const WaitListEmail: React.FC<Readonly<WaitListEmailProps>> = ({
  email,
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
            New Waitlist Signup
          </h1>

          <p style={{ fontSize: "16px", margin: "16px 0" }}>
            A new user has joined the waitlist:
          </p>

          <div
            style={{
              backgroundColor: "#1a1a1a",
              padding: "16px",
              borderRadius: "8px",
              marginTop: "16px",
            }}
          >
            <p style={{ margin: "0", fontSize: "16px" }}>
              Email: <strong>{email}</strong>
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

export default WaitListEmail;
