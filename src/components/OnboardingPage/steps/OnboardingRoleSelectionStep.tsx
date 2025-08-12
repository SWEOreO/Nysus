import { ErrorMessage, RoleCard, RoleSelector, RoleText, RoleWrapper, Subtitle, Title } from "../common";

interface Props {
  selectedRoles: string[];
  setSelectedRoles: (roles: (prevRoles: string[]) => string[]) => void;
  errorMessage?: string | null;
}

export default function OnboardingRoleSelectionStep({
  selectedRoles,
  setSelectedRoles,
  errorMessage,
}: Props) {

  const toggleRole = (role: string) => {
    setSelectedRoles((prevRoles) =>
      prevRoles.includes(role)
        ? prevRoles.filter((r) => r !== role)
        : [...prevRoles, role],
    );
  };

  return (
          <>
            <Title>
              Welcome, <span>@Isis</span>, to Nysus Pro
            </Title>
              <Subtitle>
                now let&apos;s choose <strong>at least one</strong> of the
                following
              </Subtitle>
              <RoleSelector>
                <RoleWrapper onClick={() => toggleRole("artist")}>
                  <RoleCard selected={selectedRoles.includes("artist")}>
                    <img src="/images/artist-icon.png" alt="artist-icon" />
                  </RoleCard>
                  <RoleText>
                    {`I am an `}
                    <strong> Artist</strong>
                  </RoleText>
                </RoleWrapper>
                <RoleWrapper onClick={() => toggleRole("booker")}>
                  <RoleCard selected={selectedRoles.includes("booker")}>
                    <img src="/images/booker-icon.png" alt="booker-icon" />
                  </RoleCard>
                  <RoleText>
                    {`I am an `}
                    <strong> Booker</strong>
                  </RoleText>
                </RoleWrapper>
              </RoleSelector>
              {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
            </>
        );
  
}
