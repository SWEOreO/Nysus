import {
  getCurentUserAndTeamId,
  getUserTeamDetailsWithoutUpdate,
} from "@/actions/teamActions";
import { TeamProvider } from "@/context/providers/TeamProvider";
import { UserProvider } from "@/context/providers/UserProvider";
import { Team } from "@/types";

//this is the auth layout
export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ team: string }>;
  children: React.ReactNode;
}) {
  const info = await getCurentUserAndTeamId();
  const teamId = info.teamId;
  const user = info.user;
  let teamDetails: Team | null = null;
  try {
    teamDetails = (await getUserTeamDetailsWithoutUpdate(
      user?.email ?? "",
      user?.id ?? "",
      teamId
    )) as Team;
  } catch (error) {
    // Handle the error appropriately, e.g., set a default value or rethrow
  }

  return (
    <UserProvider initialUser={user}>
      <TeamProvider initialTeamId={teamId} initialTeamDetails={teamDetails}>
        {children}
      </TeamProvider>
    </UserProvider>
  );
}
