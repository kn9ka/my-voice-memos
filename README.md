# Project Overview: NotesKeeper

## Development

Use Node.js 24.22+ LTS (`nvm use`) or Node.js 26.12+ and npm.

```sh
npm ci
npm run dev
```

`npm run dev` starts Vite with the local Cloudflare Workers runtime. Run `npm run lint`, `npm run format:check`, `npm run knip`, and `npm run build` to validate changes. Knip checks unused files, dependencies, and exports. The build checks the application, Vite, and Cloudflare configuration types and writes Cloudflare Build Output to `.cloudflare/output/v1/`.

Linting uses [Oxlint](https://oxc.rs/docs/guide/usage/linter) with native React, hooks, Fast Refresh, import, and TypeScript rules. Type-aware rules use `oxlint-tsgolint`; the build still runs TypeScript separately. `npm run lint:fix` applies safe lint fixes.

[Oxfmt](https://oxc.rs/docs/guide/usage/formatter) handles formatting and import sorting. Use `npm run format` to format the project or `npm run format:check` to check it without writing files.

The ESLint migration preserves supported lint rules and moves formatting and import ordering to Oxfmt. Naming conventions, class member ordering, and JSX prop ordering are no longer enforced because native Oxlint/Oxfmt do not implement those checks. Strict TypeScript checking covers duplicate arguments, octal syntax, and invalid `this` usage; `typescript/no-deprecated` replaces `react/no-deprecated`.

## Cloudflare Workers

The app uses [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) with SPA fallback configured in `cloudflare.config.ts`. The Cloudflare Vite plugin builds the client assets; no Worker entrypoint or server bindings are needed.

Production: [voice-memos.knyaka.dev](https://voice-memos.knyaka.dev/). The custom domain is configured in `cloudflare.config.ts` and applied on deployment.

```sh
npm run build
npm run preview
```

`npm run preview` serves the production build in the local Workers runtime. Check the complete deployment without uploading anything:

```sh
npm run deploy:check
```

To publish, authenticate with `npx cf auth login`, then run `npm run deploy`. Both deploy commands build and type-check the app before using `cf deploy --prebuilt`.

Notes remain in the browser's IndexedDB. Moving to a different origin, including a new `workers.dev` hostname, does not transfer existing notes. Speech recognition depends on browser support and microphone permission.

Production hosting uses Workers Static Assets directly; Docker and nginx are not required. Note IDs use the browser's `crypto.randomUUID()`, so use HTTPS in production or localhost during development.

## Introduction

The primary objective of this project is to develop an application dedicated to organizing and storing personal notes efficiently. This application will leverage modern technologies to provide users with a seamless and intuitive note-taking experience.

## Key Technologies

- [WebSpeechAPI](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API): Integration of speech recognition and synthesis capabilities to enable voice-based note-taking.
- [Vite](https://vitejs.dev/): A fast and efficient build tool that enhances the development workflow by offering lightning-fast cold server starts.
- [React](https://react.dev/): A popular JavaScript library for building user interfaces, ensuring a responsive and dynamic user experience.
- [Feature Sliced Design](https://feature-sliced.design/docs/get-started/overview): An architectural pattern that promotes modularity, scalability, and maintainability by organizing codebase into feature-specific slices.
- [Indexed DB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API): A web browser-based database system for storing large amounts of structured data in the browser.

## Architecture Overview

- `app`: Houses the main application configuration, including routing and style management.
- `config`: Centralizes all configuration-related aspects of the application.
- `entities`: Manages entities, helpers, constants, and data manipulation logic.
- `shared`: Contains components shared across different layouts, including API integrations, libraries, UI components, and layout structures.
- `widgets`: Also known as containers, this directory facilitates the integration of components with entities and other business logic.
- `pages`: Stores individual pages of the application.

This architectural structure ensures a clean separation of concerns, promotes reusability, and facilitates the maintenance and scalability of the application.
