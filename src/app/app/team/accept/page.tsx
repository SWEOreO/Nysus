import {
  getCurrentUserServer,
  updateUserCurrentTeamId,
} from "@/actions/teamActions";
import { redirect } from "next/navigation";

export default async function AcceptInvitePage({
  searchParams,
}: {
  searchParams: any;
}) {
  const teamId = await searchParams;
  console.log(teamId);
  let url = "/signin";

  async function acceptInvite() {
    try {
      const user = await getCurrentUserServer();
      console.log(user?.id, "crazy");
      if (!user) {
        // If no user is logged in, redirect to login page
        url = "/signin";
        return;
      }

      // Automatically update the user's current team ID
      await updateUserCurrentTeamId(user.id, teamId.teamId);
      console.log("Team invite accepted successfully.");
      // Redirect to the team page or another appropriate page
      url = "/app/profile";
    } catch (error) {
      console.log("error");
    }
  }

  const res = await acceptInvite();
  redirect(url);
}
