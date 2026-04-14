Deploy this project to Vercel and return the deployment URL.

Follow these steps in order:

## Step 1 — Check Vercel CLI
Run `vercel --version` to check if Vercel CLI is installed.
- If not installed, run: `npm install -g vercel`

## Step 2 — Check login status
Run `vercel whoami` to check if the user is logged in.
- If not logged in, tell the user to run `! vercel login` in the prompt (they need to authenticate interactively), then wait for them to confirm before continuing.

## Step 3 — Build the project
Run `npm run build` from the project root to ensure the build succeeds before deploying.
- If the build fails, show the error and stop. Do not proceed to deploy.

## Step 4 — Deploy to Vercel
Run the following command from the project root:

```
vercel --yes --prod
```

Use `--yes` to accept all defaults automatically and `--prod` to deploy to the production URL.

If this is the first time deploying (no `.vercel` directory exists), Vercel will prompt for project setup. In that case, run:

```
vercel --yes --prod
```

with these expected defaults:
- Project name: `treasure-game` (or accept the suggested name)
- Framework: Vite (auto-detected)
- Build command: `npm run build`
- Output directory: `dist`

## Step 5 — Return the URL
After deployment completes, extract and display the production URL from the output.
It will look like: `https://<project-name>.vercel.app`

Show the user:
- The production URL
- Confirm the deployment was successful
