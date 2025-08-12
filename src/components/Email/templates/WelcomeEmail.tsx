import { colors } from "@/styles/colors";
import React from "react";

interface WelcomeEmailProps {
  firstName: string | null;
}

export const WelcomeEmail: React.FC<Readonly<WelcomeEmailProps>> = ({
  firstName,
}) => {
  // Common styles that can be reused
  const textStyles = {
    base: { fontSize: "16px", margin: "10px 0" },
    heading: { margin: 0, fontWeight: 600 },
    link: { color: "#ffffff", textDecoration: "none" },
  };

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

        {/* Hero section */}
        <div
          style={{
            backgroundImage: `url('https://nysus.app/images/onboarding.png')`,
            color: "#ffffff",
            padding: "120px 24px 24px",
            textAlign: "left",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <h1
            style={{
              ...textStyles.heading,
              fontSize: "42px",
              fontWeight: 700,
              marginBottom: "12px",
            }}
          >
            HI {firstName}, WELCOME TO NYSUS
          </h1>
          <p style={{ margin: 0, fontSize: "24px", fontWeight: 600 }}>
            the party don't start 'til you log in
          </p>
        </div>

        {/* Login button */}
        <a
          style={{
            ...textStyles.link,
            backgroundColor: "transparent",
            border: "2px solid #ffffff",
            borderRadius: "999px",
            display: "inline-block",
            margin: "12px auto",
            padding: "10px 20px",
            textAlign: "center",
          }}
          target="_blank"
          href="https://www.nysus.app/signin"
          rel="noopener noreferrer"
        >
          LOG IN
        </a>

        <h2
          style={{
            ...textStyles.heading,
            fontSize: "32px",
            marginBottom: "12px",
            textTransform: "uppercase",
          }}
        >
          The start to your event journey is just one click away!
        </h2>

        {/* Main content */}
        <div style={{ padding: "24px 0" }}>
          <p style={textStyles.base}>
            We&apos;re excited to have you on board! Nysus is here to
            revolutionize how you plan, execute, and elevate your events. From
            streamlining communication to managing budgets and booking vendors,
            everything you need is now at your fingertips.
          </p>

          <p style={textStyles.base}>
            Here are a few things you can do to get started:
          </p>

          <ul
            style={{
              paddingLeft: "20px",
              fontSize: "16px",
              margin: "10px 0",
            }}
          >
            <li>Set up your profile to personalize your experience.</li>
            <li>
              Explore the <strong>Teams</strong> section to collaborate with
              others.
            </li>
            <li>
              Check out our <strong>Features</strong> to see how Nysus can work
              for you.
            </li>
          </ul>

          <p style={textStyles.base}>Let's make this journey unforgettable.</p>

          <p style={{ ...textStyles.base, fontSize: "18px", fontWeight: 700 }}>
            The Nysus Team
          </p>

          {/* CTA button */}
          <div style={{ textAlign: "center", margin: "20px 0" }}>
            <a
              href="https://nysus.app/app/profile"
              style={{
                ...textStyles.link,
                backgroundColor: "#1a1a1a",
                padding: "12px 20px",
                borderRadius: "5px",
                display: "block",
              }}
            >
              Get Started
            </a>
          </div>

          <p style={{ fontSize: "12px", fontWeight: 300 }}>
            If you have any questions, feel free to reach out to a team member
            or contact us at{" "}
            <a href="mailto:contact@nysus.app" style={{ color: "#ffffff" }}>
              contact@nysus.app
            </a>
            .
          </p>
        </div>

        {/* Footer */}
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
    </div>
  );
};

export default WelcomeEmail;
