create type contract_status as enum (
    -- Template states
    'template_global',
    'template_team',
    -- Active contract states
    'draft',
    'sent',
    'signed'
);

create table contracts (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    content jsonb not null, -- markdown content or other
    team_id uuid references teams(id),
    status contract_status not null,
    created_at timestamp with time zone default now()
);


-- Add RLS policy for contracts table
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can access contracts"
ON contracts
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);