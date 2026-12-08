# Sample Node.js Application with GitHub Actions

This project demonstrates how to build and test a Node.js application
automatically using GitHub Actions.

## Requirements

- Node.js 20 or later
- npm (included with Node.js)
- Git

## Project features

- A small HTTP API built with Node.js built-in modules (no third-party runtime dependencies)
- Unit tests using the built-in `node:test` test runner
- HTTP integration tests
- GitHub Actions workflow for automatic build and test

## Run locally

Install dependencies:

```bash
npm ci
```

Build (syntax validation):

```bash
npm run build
```

Run tests:

```bash
npm test
```

Start the server:

```bash
npm start
```

Open:

```text
http://localhost:3000/api/greeting?name=Minakshi
```

Expected JSON response:

```json
{
  "message": "Hello, Minakshi! Welcome to Node.js."
}
```

The default endpoint is:

```text
http://localhost:3000/api/greeting
```

## GitHub Actions workflow

Workflow file:

```text
.github/workflows/build-and-test.yml
```

It runs automatically when code is pushed to `main` or `release`, and
when a pull request targets either branch.

The workflow performs these steps:

1. Checks out the repository.
2. Sets up Node.js 20.
3. Installs dependencies using `npm ci`.
4. Runs `npm run build`.
5. Runs `npm test`.

## Push to GitHub

Create an empty repository on GitHub, then run these commands from this folder:

```bash
git init
git add .
git commit -m "Add Node.js app with GitHub Actions"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own GitHub repository URL.

After pushing, open your GitHub repository and select the **Actions** tab
to see the workflow run.

## Project structure

```text
node-github-actions/
├── .github/
│   └── workflows/
│       └── build-and-test.yml
├── src/
│   ├── greeting.js
│   └── server.js
├── test/
│   ├── greeting.test.js
│   └── server.test.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```
