# Project Summary

## Overview

This project is an Angular web application, apparently designed as a personal portfolio site. Its structure includes a portfolio home page and layout, reusable interface components for profile details, education, skills, cards and dialogs, and a scroll-reveal directive. The supplied file listing does not include the contents of the files, so the purpose and implementation details are inferred from their names.

## Languages, frameworks, and libraries

- **TypeScript** — application logic, components, directives, and services.
- **HTML** — Angular templates and the application entry page.
- **CSS** — component- and page-level styling, plus global styles.
- **Angular** — application framework, with routing and configuration files, standalone-style component naming, and Angular test files.
- **Nginx** — deployment or web-server configuration is present under `docker/`.
- No additional application libraries can be confirmed from the file listing alone; dependency details would be in `docker/package.json`.

## Project structure

### Application source

The main source code is under `/src/`:

- `/src/app/` — root application files and feature code.
  - `/src/app/components/` — reusable UI components:
    - `action-dialog`
    - `education`
    - `flip-card`
    - `hero-page`
    - `info-card`
    - `profile-details`
    - `sidebar`
    - `skills`
    - `stepper`
  - `/src/app/directives/` — custom directives, including `scroll-reveal.directive.ts`.
  - `/src/app/pages/` — page-level views:
    - `portfolio-home`
    - `portfolio-layout`
  - `/src/app/services/` — application services, including `language.service.ts`.
- `/src/index.html` — application HTML entry page.
- `/src/main.ts` — application bootstrap entry point.
- `/src/styles.css` — global styles.

### Tests

Angular spec files are located alongside the code they test, including the root app, components, and portfolio pages. TypeScript test configuration is provided by `/src/tsconfig.spec.json`.

## Build, configuration, and project files

The following files are relevant to project setup, build configuration, testing, deployment, or project documentation:

- `/Dockerfile` — container image build instructions.
- `/README.md` — project documentation and likely setup guidance.
- `/angular.json` — Angular CLI workspace and build configuration.
- `/docker/nginx.conf` — Nginx configuration for serving the application.
- `/docker/package.json` — project dependencies and package scripts.
- `/sonar-project.properties` — SonarQube or SonarCloud analysis configuration.
- `/src/app/app.config.ts` — root application configuration.
- `/src/app/app.routes.ts` — application route definitions.
- `/src/tsconfig.app.json` — TypeScript configuration for the application.
- `/src/tsconfig.json` — TypeScript configuration.
- `/src/tsconfig.spec.json` — TypeScript configuration for tests.

## Documentation

- Project documentation is located at `/README.md`.
- No separate documentation directory or additional documentation files are listed.