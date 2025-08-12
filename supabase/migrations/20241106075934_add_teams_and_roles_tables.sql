CREATE TABLE teams (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email_domain_whitelist TEXT[] DEFAULT '{}',  -- Array of whitelisted domains
    created_at TIMESTAMPTZ DEFAULT NOW()
);

DROP TABLE IF EXISTS roles;

CREATE TYPE team_member_role AS ENUM ('admin', 'member');

CREATE TABLE team_members (
    team_id UUID REFERENCES teams(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    role team_member_role NOT NULL,
    assigned_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (team_id, user_id)
);