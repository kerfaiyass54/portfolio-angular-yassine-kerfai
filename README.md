# Angular Developer Portfolio

[![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Docker](https://img.shields.io/badge/Docker-Nginx-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)

[![My Skills](https://skillicons.dev/icons?i=angular,ts,bootstrap,css,html,rxjs,nodejs,docker,nginx,githubactions,sonarqube,git,github)](https://skillicons.dev)

A responsive, animated, single-page portfolio built with **Angular 21**, standalone components and TypeScript. It presents a software engineer's profile, education, technical skills, selected projects and contact information through a component-oriented UI.

---

## ✨ Features

- **Portfolio landing page:** hero section, profile details and structured navigation.
- **Profile and education:** dedicated components for personal information and academic background.
- **Skills explorer:** grouped technical skills with visual presentation.
- **Project showcase:** project cards with details and external repository links.
- **Reusable UI components:** action dialog, flip cards, information cards, sidebar, stepper and loading screen.
- **Scroll interactions:** reusable scroll-reveal directive and animated page sections.
- **Language support:** centralized language state through `LanguageService`.
- **Responsive styling:** component-level CSS plus global styles and Bootstrap utilities.
- **Accessibility-minded structure:** semantic templates and keyboard interaction support in interactive components.

## 🧭 Application Sections

| Area                     | Implementation                          |
| ------------------------ | --------------------------------------- |
| Portfolio layout         | `pages/portfolio-layout`                |
| Home / project overview  | `pages/portfolio-home`                  |
| Hero presentation        | `components/hero-page`                  |
| Profile information      | `components/profile-details`            |
| Education                | `components/education`                  |
| Skills                   | `components/skills`                     |
| Project / action dialogs | `components/action-dialog`              |
| Cards and interactions   | `components/info-card`, `flip-card`     |
| Navigation and loading   | `components/sidebar`, `loading-screen`  |
| Step-based content       | `components/stepper`                    |
| Scroll reveal            | `directives/scroll-reveal.directive.ts` |

The route configuration is intentionally small: the root route loads the portfolio layout and lazily loads the home page; unknown routes redirect to the root. This is a portfolio frontend, not a backend/API application.

## 🏗️ Architecture

```mermaid
flowchart TD
  Browser[Visitor] --> App[Angular standalone application]
  App --> Routes[Angular Router]
  Routes --> Layout[Portfolio Layout]
  Layout --> Home[Portfolio Home Page]
  Home --> Components[Hero / Profile / Education / Skills / Projects]
  Home --> Shared[Dialogs / Cards / Stepper / Sidebar]
  Home --> Directive[Scroll Reveal Directive]
  Components --> Language[Language Service]
  App --> Styles[Global CSS + component CSS + Bootstrap]
  App --> Build[Angular production build]
  Build --> Nginx[Nginx static hosting]
```

## 🛠️ Technology Stack

| Category           | Technologies                                         |
| ------------------ | ---------------------------------------------------- |
| Framework          | Angular 21.2, standalone components, Angular Router  |
| Language           | TypeScript 5.9                                       |
| Reactive utilities | RxJS 7                                               |
| Styling            | CSS, Bootstrap 5.3, Bootstrap Icons                  |
| Developer icons    | Devicon, Flag Icons                                  |
| Build tooling      | Angular CLI / Angular build                          |
| Testing            | Vitest, jsdom                                        |
| Formatting         | Prettier                                             |
| Hosting            | Multi-stage Docker build, Nginx                      |
| CI / quality       | GitHub Actions, SonarQube, GitHub Container Registry |

## 📁 Repository Structure

```text
portfolio-angular-yassine-kerfai/
├── .github/workflows/ci.yml
├── docker/
│   └── nginx.conf
├── public/
├── src/
│   ├── app/
│   │   ├── components/
│   │   ├── directives/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── Dockerfile
├── angular.json
├── package.json
└── tsconfig*.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 22
- npm 11 (the package declares npm 11.19)
- Git
- Docker Desktop / Docker Engine (optional, for container deployment)

### Local development

```bash
git clone https://github.com/kerfaiyass54/portfolio-angular-yassine-kerfai.git
cd portfolio-angular-yassine-kerfai
npm ci
npm start
```

Open [http://localhost:4200](http://localhost:4200). Angular's development server reloads when source files change.

### Build and tests

```bash
npm run build
npm test
npm run format:check
```

To format the source:

```bash
npm run format
```

The test command runs the configured Angular/Vitest test setup. End-to-end testing is not configured in the repository; `ng e2e` requires a separately installed E2E framework.

## 🐳 Docker Deployment

The Dockerfile builds the Angular production bundle with Node 22 and serves the generated browser output through Nginx.

```bash
docker build -t portfolio-angular-yassine-kerfai .
docker run --rm -p 8080:80 portfolio-angular-yassine-kerfai
```

Open [http://localhost:8080](http://localhost:8080).

## 🔄 CI / CD

The workflow in `.github/workflows/ci.yml` defines separate jobs for:

1. Production Angular build.
2. Unit tests.
3. SonarQube quality analysis.
4. Docker image build and GHCR publication (publishing is skipped for pull requests).
5. PDF CI report generation and artifact upload.
6. Optional email delivery of the report to the triggering contributor.

Configure repository secrets when enabling the corresponding integrations:

- `SONAR_TOKEN`, `SONAR_HOST_URL`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`
- Optional `SMTP_FROM` and `CI_REPORT_EMAIL`

The SMTP settings are optional; CI build and test jobs do not require email credentials.

## ⚙️ Configuration

This repository is a static Angular portfolio and currently has no backend service or required runtime API key. External links and portfolio content are maintained in the Angular components/services. Update the relevant component data when adding projects or changing profile content.

## 🧪 Quality Checklist

- Run `npm ci` after dependency changes.
- Run `npm run build` before opening a pull request.
- Run `npm test` and `npm run format:check`.
- Keep reusable UI in focused standalone components.
- Keep language text in the language service rather than duplicating it in templates.
- Do not commit generated `dist/`, local secrets or dependency folders.

## 🤝 Contributing

1. Create a focused branch: `git checkout -b feature/your-change`.
2. Keep component, template and styling responsibilities separated.
3. Add or update tests for behaviour changes.
4. Run the build, tests and formatter check.
5. Open a pull request with screenshots for visual changes.

---

**Built with Angular, TypeScript and a focus on clean, maintainable UI engineering.**
