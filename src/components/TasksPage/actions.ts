"use server";

import { EmailTemplate } from "@/components/Email";
import { sendEmail } from "@/lib/email";

export async function sendTaskAssignmentEmail(
  to: string,
  firstName: string | null,
  taskName: string,
  projectName: string,
  dueDate: string,
  assignerName: string,
  teamName: string
) {
  try {
    await sendEmail({
      template: EmailTemplate.TASK_ASSIGNED,
      to,
      firstName,
      taskName,
      projectName,
      dueDate,
      assignerName,
      teamName,
    });
  } catch (error) {
    console.error("Error sending task assignment email:", error);
  }
}