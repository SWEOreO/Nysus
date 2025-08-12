import JoinFormEmail from "./templates/JoinFormEmail";
import AssignedTaskEmail from "./templates/TaskEmail";
import TeamInviteEmail from "./templates/TeamInviteEmail";
import WaitlistEmail from "./templates/WaitListEmail";
import WelcomeEmail from "./templates/WelcomeEmail";

export enum EmailTemplate {
  TEAM_INVITE = 'TEAM_INVITE',
  WELCOME = 'WELCOME',
  PASSWORD_RESET = 'PASSWORD_RESET',
  TASK_ASSIGNED = 'TASK_ASSIGNED',
  WAITLIST = 'WAITLIST',
  JOIN_FORM = 'JOIN_FORM',
  // ... other types
}

export const  EMAIL_TEMPLATES = {
  TeamInviteEmail,
  WelcomeEmail,
  AssignedTaskEmail,
  WaitlistEmail,
  JoinFormEmail
} ;

// ... add other templates here