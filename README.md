# pousada-app

Small demo app for the "pousada" coding exercise. This repository is a minimal Node.js project used to demonstrate semantic commits, issue references and a simulated BREAKING CHANGE.

Files:
- `index.js` - application entrypoint / demo runner
- `auth.js` - small simulated authentication module

How to run
1. Install Node.js (if you want to run locally).
2. From the project root run:

```powershell
npm install
npm start
```

Git workflow notes
- Commits use semantic commit messages (e.g. `feat(auth): ...`, `refactor!: ...`).
- Some commits reference issues (e.g. `Closes #3`).
- One commit purposely contains a `BREAKING CHANGE` in the body to simulate a breaking API change.

Remote
Add a remote and push as needed; example:

```powershell
git remote add origin https://github.com/<your-user>/pousada-app.git
git push -u origin main
```
