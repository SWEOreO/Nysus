import { EMAIL_TEMPLATES, EmailTemplate } from "@/components/Email";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

type EmailProps =
  | {
      template: EmailTemplate.TEAM_INVITE;
      to: string;
      firstName: string | null;
      teamName: string;
      inviterName: string;
      teamId: string;
    }
  | {
      template: EmailTemplate.WELCOME;
      to: string;
      firstName: string | null;
    }
  | {
      template: EmailTemplate.TASK_ASSIGNED;
      to: string | string[];
      firstName: string | null;
      taskName: string;
      projectName: string;
      dueDate: string;
      assignerName: string;
      teamName: string;
    }
  | {
      template: EmailTemplate.WAITLIST;
      email: string;
      to: string | string[];
    }
  | {
      template: EmailTemplate.JOIN_FORM;
      to: string | string[];
      name: string;
      email: string;
      message: string;
    };

export async function sendEmail(props: EmailProps) {
  console.log("Sending email with template:", props.template);

  let emailComponent;
  let subject;

  switch (props.template) {
    case EmailTemplate.TEAM_INVITE:
      emailComponent = EMAIL_TEMPLATES.TeamInviteEmail({
        firstName: props.firstName,
        teamName: props.teamName,
        inviterName: props.inviterName,
        teamId: props.teamId,
      });
      subject = `You've been invited to join ${props.teamName} on Nysus`;
      break;
    case EmailTemplate.WELCOME:
      emailComponent = EMAIL_TEMPLATES.WelcomeEmail({
        firstName: props.firstName,
      });
      subject = "Welcome to Nysus";
      break;
    case EmailTemplate.TASK_ASSIGNED:
      emailComponent = EMAIL_TEMPLATES.AssignedTaskEmail({
        firstName: props.firstName,
        taskName: props.taskName,
        projectName: props.projectName,
        dueDate: props.dueDate,
        assignerName: props.assignerName,
        teamName: props.teamName,
      });
      subject = `New Task Assigned${props.taskName ? `: ${props.taskName}` : ""}`;
      break;
    case EmailTemplate.WAITLIST:
      emailComponent = EMAIL_TEMPLATES.WaitlistEmail({
        email: props.email,
      });
      subject = "New Waitlist:  " + props.email;
      break;
    case EmailTemplate.JOIN_FORM:
      emailComponent = EMAIL_TEMPLATES.JoinFormEmail({
        name: props.name,
        email: props.email,
        message: props.message,
      });
      subject = "New Join Form Submission";
      break;
    default:
      throw new Error("Invalid email template");
  }

  const { data, error } = await resend.emails.send({
    from: "Nysus <hello@mail.nysus.app>",
    to: props.to,
    subject,
    react: emailComponent,
  });

  if (error) throw error;
  return data;
}
