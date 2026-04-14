Deploy this project to GitHub Pages.

Follow these steps in order:

## Step 1 — Check gh CLI

Run `gh --version` to check if GitHub CLI is installed.
- If not installed, tell the user to install it:
  - macOS: `brew install gh`
  - Or download from https://cli.github.com
  Then stop and wait for them to confirm installation before continuing.

## Step 2 — Check GitHub login status

Run `gh auth status` to check if the user is logged in.
- If not logged in, tell the user to run `! gh auth login` in the prompt (they need to authenticate interactively), then wait for them to confirm before continuing.

## Step 3 — Detect project info

Run the following to get the project's package name and current git state:
```
cat package.json | grep '"name"'
git remote -v 2>/dev/null || echo "no-remote"
git status 2>/dev/null || echo "no-git"
```

From this, determine:
- `REPO_NAME`: use the package.json `name` field (strip any `@scope/` prefix, replace spaces/underscores with hyphens)
- `GH_USER`: run `gh api user --jq '.login'` to get the authenticated GitHub username

## Step 4 — Initialize git if needed

If the project has no git repo (no `.git` directory), run:
```
git init
git add .
git commit -m "initial commit"
```

## Step 5 — Create GitHub repository if needed

Check if a remote named `origin` already exists:
- If no remote exists, create the GitHub repo and add it as origin:
  ```
  gh repo create <REPO_NAME> --public --source=. --remote=origin --push
  ```
  - Use `--public` so GitHub Pages works on free accounts.
  - If the repo name is already taken, try `<REPO_NAME>-game` or ask the user to pick a name.
- If origin already exists, skip this step.

## Step 6 — Configure Vite base path for GitHub Pages

GitHub Pages serves your site at `https://<GH_USER>.github.io/<REPO_NAME>/`, so the Vite `base` must match.

Read `vite.config.ts` and check if `base` is already set to `/<REPO_NAME>/`.
- If not set (or set to `/`), update `vite.config.ts` to add `base: '/<REPO_NAME>/'` inside `defineConfig({...})`.
- Example result:
  ```ts
  export default defineConfig({
    base: '/<REPO_NAME>/',
    plugins: [react()],
    ...
  })
  ```

## Step 7 — Build the project

Run `npm run build` from the project root.
- If the build fails, show the error and stop. Do not proceed.
- The output directory is `build/` (as configured in this project).

## Step 8 — Deploy to gh-pages branch

Check if `gh-pages` npm package is available:
```
npx gh-pages --version 2>/dev/null
```

Deploy the `build/` directory to the `gh-pages` branch:
```
npx gh-pages -d build
```

This will:
1. Create (or update) a `gh-pages` branch with only the contents of `build/`
2. Push it to the `origin` remote

If `npx gh-pages` fails because of a dirty working tree, commit any pending changes first:
```
git add .
git commit -m "update build config for GitHub Pages"
git push origin main
```
Then retry the deploy command.

## Step 9 — Enable GitHub Pages (if first time)

Run the following to ensure GitHub Pages is configured to serve from the `gh-pages` branch:
```
gh api repos/<GH_USER>/<REPO_NAME>/pages \
  --method POST \
  --field source='{"branch":"gh-pages","path":"/"}' \
  2>/dev/null || echo "pages-already-configured"
```

If you get an error that Pages is already enabled, ignore it and continue.

## Step 10 — Return the URL

The deployed URL will be:
```
https://<GH_USER>.github.io/<REPO_NAME>/
```

Show the user:
- The GitHub Pages URL
- The GitHub repository URL: `https://github.com/<GH_USER>/<REPO_NAME>`
- Note: GitHub Pages may take 1–2 minutes to become live after first deployment.
