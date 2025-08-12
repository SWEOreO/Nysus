import { colors } from "@/styles/colors";
import React from "react";

interface TeamInviteEmailProps {
  firstName: string | null;
  teamName: string;
  inviterName: string;
  teamId: string;
}

//TODO: finish this funnel by making an accept team email so that it is seamless. this will not take long

export const TeamInviteEmail: React.FC<Readonly<TeamInviteEmailProps>> = ({
  firstName,
  teamName,
  inviterName,
  teamId,
}) => (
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

      <div style={{ margin: "auto" }}>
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
              margin: 0,
              fontSize: "42px",
              fontWeight: 700,
              marginBottom: "12px",
            }}
          >
            HI {firstName}, YOU HAVE BEEN INVITED
          </h1>
          <p style={{ margin: 0, fontSize: "24px", fontWeight: 600 }}>
            your new team awaits you.
          </p>
        </div>
        <div
          style={{
            margin: "12px auto",
            padding: 24,
          }}
        >
          <a
            style={{
              backgroundColor: "transparent",
              border: "2px solid #ffffff",
              borderRadius: "999px",
              display: "inline-block",
              textDecoration: "none",
              color: "#ffffff",
              margin: "12px auto",
              padding: "10px 20px",
              textAlign: "center",
            }}
            target="_blank"
            href={`https://nysus.app/app/team/accept?teamId=${teamId}`}
          >
            ACCEPT INVITE
          </a>
        </div>
        <div>
          <div
            style={{
              padding: 24,
              boxSizing: "border-box",
              color: colors.white,
              textAlign: "left",
            }}
          >
            <h2 style={{ fontSize: "24px", margin: "10px 0", fontWeight: 500 }}>
              Exciting news—you &apos;ve been invited to join{" "}
              <strong>{teamName}</strong> by <strong>{inviterName}</strong>
            </h2>
            <p
              style={{
                fontSize: "16px",
                margin: "10px 0",
              }}
            >
              Together, you &apos;ll collaborate, organize, and bring ideas to
              life with all the tools and resources <strong>Nysus Pro</strong>{" "}
              has to offer.
            </p>

            <p
              style={{
                fontSize: "16px",
                margin: "10px 0",
              }}
            >
              Ready to jump in?{" "}
              <a
                href={`https://nysus.app/app/team/accept?teamId=${teamId}`}
                target="_blank"
                style={{ color: colors.blue, fontWeight: 700 }}
              >
                Accept Invitation
              </a>
            </p>
            <p
              style={{
                fontSize: "16px",
                margin: "10px 0",
              }}
            >
              Once you&apos;re in, you&apos;ll gain access to your team&apos;s
              dashboard, where you can view tasks, share updates, and connect
              seamlessly with your teammates.
            </p>
            <p
              style={{
                fontSize: "16px",
                margin: "10px 0",
              }}
            >
              Welcome to the team! <br />
              <strong> The Nysus Team</strong>
            </p>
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
  </div>
);

export default TeamInviteEmail;
