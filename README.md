This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started
This uses pnpm which makes this very fast. To run things you will just have to do the following:

```bash
pnpm dev # for development
```

```bash
pnpm build # for building the project
```

This will start the project at [http://localhost:3000](http://localhost:3000). 

We are using the app router, which makes things pretty easy for us to expand and growth project. 

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.


## Supabase Database Management

We use Supabase for our database management. This guide explains how to work with our Supabase setup.

### Prerequisites

1. Install Supabase CLI globally:
   ```
   npm install -g supabase
   ```
2. Log in to Supabase:
   ```
   supabase login
   ```
3. Link the project:
   ```
   supabase link --project-ref fyzhoyzepqjcjghsepdr
   ```
   When prompted for the database password, take it from the .env file (or reset in supabase, but then update the .env file with the new one).

### Initial Setup

For new developers joining the project:

1. Pull the latest database schema:
   ```
   supabase pull
   ```
2. Generate TypeScript types:
   ```
   pnpm db:types
   ```

### Making Database Changes

1. Create a new migration:
   ```
   supabase migration new your_migration_name
   ```
2. Edit the newly created SQL file in the `supabase/migrations` directory.
3. Apply the migration:
   ```
   pnpm db:push
   ```
4. Update local types:
   ```
   pnpm db:types
   ```

### Useful Commands

- `pnpm db:push`: Apply migrations to the database
- `pnpm db:pull`: Pull the latest database schema
- `pnpm db:types`: Generate or update TypeScript types from the database schema
- `pnpm db:update`: Perform all of the above three operations in sequence

### Best Practices

1. Always create a migration for database changes. Don't make changes directly in the Supabase dashboard unless it's for emergency fixes.
2. Keep migrations small and focused on a single change when possible.
3. Test your migrations locally before pushing to the shared development or production environment.
4. After applying migrations, always update and commit the generated TypeScript types.
5. (Later: we can enabling branching on supabase postgres to test db updates on staging before deploying directly to production)

### Note on Migration History

Our migration history starts from Oct 13th 2024. The current schema as of that date is considered the baseline, and all migrations are applied on top of that. If you need to reference the full schema, check the `nysus/supabase/backups/20241013065253_schema_dump_before_migrations.sql` file.

### Zustand vs Postgres state management
- Postgres is the source of truth
- Zustand will fetch latest state from postgres on initial load of the page. We event-links, etc, we use supabase realtime to update changes in the background for snappier loading

### Auth & Emailing

We are using Supabase auth. Most settings are visible from this code base, but e.g. Callback URLs need to be defined directly in the Supabase Auth Web Dashboard.

To send invitation emails, we are using Supabase Auth Email templates. They can be edited in the Supabase Auth Dashboard
We are using these 3 supabase templates:
- Unregistered users: "invite user"
- Registered users that didn't sign up yet: "Confirm signup"
- Registered users getting invited to a new team: "magic link"/OTP --> WIP change to resend, once nysus.app domain has necessary DNS records for resend 

We can send more custom email using this with a workaround (adding custom metadata to user profiles, which could contain the email content, which then gets passed to the email template), but a dedicated email tool like Resend would be easier in the future.

### Websocket Server for Live Notes Collaboration

- We have a websocket server running on fly.io to synchronize notes for collaborative editing.
- The server code is in the `websocket-server` folder in the root. This folder has its own pnpm package dependencies, etc.
- To deploy/update the server code on fly.io, use the fly CLI: run `fly deploy && fly scale count 1` within the `websocket-server` folder to deploy the latest `src/index.ts` for a single node (deploys 2 by default, which increases sync complexity across nodes)
- Env vars of Supabase were added to fly io via `fly secrets set -a nysus-collab-ws SUPABASE_URL="your-supabase-project-url" SUPABASE_SERVICE_KEY="your-supabase-service-role-key"`