import { colors } from "@/styles/colors";
import React from "react";

interface AssignedTaskEmailProps {
  firstName: string | null;
  taskName: string;
  projectName: string;
  dueDate: string; // Format: "YYYY-MM-DD"
  assignerName: string;
  teamName: string;
}

const AssignedTaskEmail: React.FC<Readonly<AssignedTaskEmailProps>> = ({
  firstName,
  taskName,
  projectName,
  dueDate,
  assignerName,
  teamName,
}) => {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: colors.appBlack,
        color: "#fff",
        textAlign: "center",
      }}
    >
      <div style={{ margin: "auto", maxWidth: "600px", padding: "20px 0px" }}>
        <img
          src="https://nysus.app/images/logo.png"
          alt="Nysus Logo"
          style={{ height: "60px", marginBottom: "20px" }}
        />

        <h1
          style={{
            fontSize: "32px",
            margin: "40px 0px 20px",
            maxWidth: "240px",
          }}
        >
          YOU HAVE A NEW TASK
        </h1>
        <div
          style={{
            margin: "0 auto",
            borderRadius: "8px",
            padding: "24px",
          }}
        >
          <img
            src="https://nysus.app/images/task%20email%20small.gif"
            alt="man checking task"
            style={{ width: "100px", marginBottom: "20px" }}
          />
          <div
            style={{
              padding: 24,
              borderRadius: 12,
              boxSizing: "border-box",
              background: colors.white,
              color: colors.appBlackText,
              textAlign: "left",
            }}
          >
            <h2 style={{ fontSize: "24px", margin: "10px 0" }}>
              Hi{" "}
              <span style={{ fontWeight: 700 }}>
                {firstName ? `${firstName}` : ""}
              </span>
              ,
            </h2>

            <p style={{ fontSize: "18px", margin: "10px 0" }}>
              You&apos;ve been assigned a{" "}
              <span style={{ fontWeight: 500 }}>new task</span> in{" "}
              <span style={{ fontWeight: 600 }}>{teamName}</span> by{" "}
              <strong>{assignerName}</strong>.
            </p>

            <p
              style={{
                fontSize: "18px",
                margin: "10px 0",
                textDecoration: "underline",
              }}
            >
              Click the button below to view the task details: .
            </p>
            <a
              //todo: get this exact task link
              href="https://nysus.app/app/tasks"
              style={{
                display: "block",
                color: colors.white,
                backgroundColor: colors.purple,
                textDecoration: "none",
                padding: "12px 20px",
                borderRadius: "12px",
                fontSize: "16px",
                margin: "auto",
                marginTop: "20px",
                maxWidth: "400px",
                textAlign: "center",
              }}
            >
              View Task
            </a>
          </div>
        </div>
        <p style={{ fontSize: "12px", fontWeight: 300 }}>
          If you have any questions, feel free to reach out to a team member or
          contact us at <a href="mailto:contact@nysus.app">contact@nysus.app</a>
          .
        </p>
      </div>
      <footer style={{ marginTop: "40px" }}>
        <a
          style={{
            fontSize: "14px",
            color: "#D9D9D9",
            textAlign: "center",
            minWidth: "120px",
          }}
          href="https://www.nysus.app/"
        >
          www.nysus.app
        </a>
      </footer>
    </div>
  );
};

export default AssignedTaskEmail;
