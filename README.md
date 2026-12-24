
# Haseeb Ahmad — Portfolio Website

## Project Overview

This project is a personal portfolio website built with React and Vite. It demonstrates my portfolio, skills, and projects.

## Live Website

https://haseeb-ahmad-7050.github.io/portfolio-ci-cd/

## Technologies Used

- React
- Vite
- JavaScript
- HTML and CSS
- Git and GitHub
- GitHub Actions
- GitHub Pages

## Run the Project Locally

Make sure Node.js is installed on your computer.

1. Clone the repository:

   ```bash
   git clone https://github.com/Haseeb-Ahmad-7050/portfolio-ci-cd.git
   ```

2. Open the project folder:

   ```bash
   cd portfolio-ci-cd
   ```

3. Install dependencies:

   ```bash
   npm ci
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Build and Test

Create a production build:

```bash
npm run build
```

Run automated tests:

```bash
npm test
```

Run the project check:

```bash
npm run check
```

## CI/CD Pipeline

![Portfolio pipeline](https://github.com/Haseeb-Ahmad-7050/portfolio-ci-cd/actions/workflows/pages.yml/badge.svg)

The workflow is in [.github/workflows/pages.yml](.github/workflows/pages.yml).

| Event | Build and test | Deploy |
| --- | --- | --- |
| Push to `main` | Yes | Yes, if the build job passes |
| Pull request to `main` | Yes | No (no preview site is published) |
| Manual run on `main` | Yes | Yes, if the build job passes |

### Checks and their limits

| Check | Detects | Does not prove |
| --- | --- | --- |
| `npm run check` | Common code mistakes (oxlint) | That the site behaves correctly |
| `npm run build` | Errors while bundling | Every runtime error |
| Metadata test | Missing title, viewport or description | Good SEO |
| Section test | Missing About, Skills, Projects or Contact section | That the content is accurate |
| Asset test | Missing files or a wrong base path | That external links work |

### Evidence

| Evidence | Link | Commit |
| --- | --- | --- |
| First successful deployment | [run](https://github.com/Haseeb-Ahmad-7050/portfolio-ci-cd/actions/runs/39772239384) | `11e04eb` |
| Failed check (direct push to `main`) | [run](https://github.com/Haseeb-Ahmad-7050/portfolio-ci-cd/actions/runs/39836824405) | `1f9c6c1` |
| Repaired check (direct push to `main`) | [run](https://github.com/Haseeb-Ahmad-7050/portfolio-ci-cd/actions/runs/39837420542) | `7e29049` |
| Visible update deployed automatically | [run](https://github.com/Haseeb-Ahmad-7050/portfolio-ci-cd/actions/runs/45631700053) | `3238307` |

## AI Usage

See [AI-USAGE.md](AI-USAGE.md) for documentation of AI assistance used during this project.
