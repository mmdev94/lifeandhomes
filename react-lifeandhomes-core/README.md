# React SaaS Dashboard Starter

This project serves as a **comprehensive starter template** designed to **accelerate the development of modern SaaS application dashboards**. It provides a well-structured, feature-rich foundation, incorporating best practices and a modern tech stack to enhance developer productivity and build scalable applications.

## Project Goals

*   🚀 **Accelerate Development**: Get your SaaS dashboard project up and running quickly with a pre-configured setup, common features, and a ready-to-use architecture.
*   🛡️ **Promote Best Practices**: Encourage modern development standards, including strong type safety, modular design, efficient state management, and clear API integration patterns.
*   ✨ **Enhance Developer Experience (DX)**: Offer a streamlined workflow with fast build tools, integrated linting, type-safe routing, and organized code structure.
*   📈 **Ensure Scalability & Maintainability**: Provide a solid architectural foundation that supports growing applications and makes long-term maintenance easier.
*   🧩 **Offer a Flexible Foundation**: While opinionated for a good start, the structure allows for customization and extension to fit specific SaaS product needs.

## What's Included? (Features)

*   **Modern Frontend Stack**: [Vite](https://vitejs.dev/) for lightning-fast HMR and optimized builds, [React](https://react.dev/) (v19 with Concurrent Features) for UI, and [TypeScript](https://www.typescriptlang.org/) for strong typing.
*   **Type-Safe Routing**: [TanStack Router](https://tanstack.com/router) with file-based routing for organized and type-safe navigation. Includes devtools.
*   **Efficient Server State Management**: [TanStack Query](https://tanstack.com/query) for fetching, caching, and updating asynchronous data with [@lukemorales/query-key-factory](https://github.com/lukemorales/query-key-factory) for type-safe query keys. Includes devtools.
*   **Flexible Form Handling**: [TanStack Form](https://tanstack.com/form) for building and managing forms with Zod validation.
*   **Modular & Scalable Architecture**: Feature-driven design (`src/components/features/`) to keep the codebase organized as the application grows.
*   **Reusable UI Components**: A foundational UI library in `src/components/ui/` (e.g., Button, Input, Layouts) built with [Headless UI](https://headlessui.com/) and styled with [Tailwind CSS](https://tailwindcss.com/), promoting consistency and reusability.
*   **Styling**: Tailwind CSS (v4) for utility-first styling, with `clsx` for conditional class names.
*   **API Client**: Pre-configured [Axios](https://axios-http.com/) instance for API communication.
*   **Comprehensive Linting**: Pre-configured [ESLint](https://eslint.org/) for code quality and consistency.
*   **Package Management**: Uses [Bun](https://bun.sh/) for fast and efficient package management.
*   **Task Automation**: [Task](https://taskfile.dev/) for defining and running project tasks.
*   **Path Aliases**: `@/*` alias configured for easy imports from the `src` directory.

## Tech Stack

*   **Framework/Library**: React 19+
*   **Build Tool**: Vite
*   **Language**: TypeScript
*   **Routing**: TanStack Router
*   **Server State Management**: TanStack Query, @lukemorales/query-key-factory
*   **Form Management**: TanStack Form
*   **Schema Validation**: Zod
*   **UI Primitives**: Headless UI (leveraged for building custom UI components)
*   **Styling**: Tailwind CSS v4, clsx
*   **API Client**: Axios
*   **Package Manager**: Bun
*   **Linting**: ESLint
*   **Task Runner**: Task

## How to Use This Starter

### Prerequisites

*   [Bun](https://bun.sh/docs/installation) installed on your system.

### Getting Started

1.  **Clone or Use as a Template:**
    *   Clone this repository:
        ```bash
        git clone <repository-url> your-project-name
        cd your-project-name
        ```
    *   Alternatively, use this repository as a template on GitHub.

2.  **Install Dependencies:**
    Navigate to the project directory and run:
    ```bash
    bun install
    ```

3.  **Configure Environment Variables:**
    *   This starter might use environment variables (e.g., for API endpoints). Create a `.env` file by copying `.env.example` (if provided) and update the necessary values.
    *   Global constants like `API_URL` are managed in `src/const.ts`. Update this file if your API base URL is different.

4.  **Run the Development Server:**
    ```bash
    bun run dev
    ```
    This will start the Vite development server, typically accessible at `http://localhost:5173`. The application will automatically reload when you make changes.

### Building for Production

To create a production build:
```bash
bun run build
```
The optimized static assets will be placed in the `dist` directory.

### Available Scripts

(Defined in `package.json`)

*   `bun run dev`: Starts the development server with Vite.
*   `bun run build`: Compiles TypeScript and builds the application for production using Vite.
*   `bun run lint`: Lints the codebase using ESLint.
*   `bun run preview`: Serves the production build locally for preview.

## Project Structure Overview

The project follows a structured organization to promote modularity and maintainability:

```
.
├── public/                   # Static assets served directly
├── src/
│   ├── App.tsx               # Root React component, global providers (QueryClient, Router)
│   ├── main.tsx              # Application entry point (renders App)
│   ├── api.ts                # Axios API client setup
│   ├── assets/               # Static assets (images, fonts) imported into components
│   ├── components/
│   │   ├── features/         # Feature-specific modules (e.g., login, posts)
│   │   │   └── [featureName]/
│   │   │       ├── [featureName].api.ts    # API call hooks (using TanStack Query)
│   │   │       ├── [featureName].const.ts  # Feature-specific constants
│   │   │       ├── [featureName].form.tsx  # React components for forms (using TanStack Form)
│   │   │       └── [featureName].types.ts  # TypeScript types for the feature
│   │   ├── layouts/          # Layout components (e.g., PublicLayout, AuthLayout)
│   │   ├── pages/            # Page components (e.g., LoginPage)
│   │   └── ui/               # Generic, reusable UI components (Button, Input, Fieldset, etc.)
│   ├── const.ts              # Global application constants (e.g., API_URL)
│   ├── index.css             # Global styles, Tailwind CSS imports
│   ├── routes/               # TanStack Router route definitions (file-based)
│   │   ├── __root.tsx        # Root layout and context for all routes
│   │   ├── _public.tsx       # Layout for public routes
│   │   ├── _public.login.tsx # Login page route
│   │   └── index.tsx         # Root path (/) route
│   ├── routeTree.gen.ts      # Auto-generated by TanStack Router (do not edit)
│   └── types.ts              # Global TypeScript types (e.g., PaginatedResponse)
├── .gitignore
├── README.md
├── Taskfile.yml              # Task definitions for Task runner
├── bun.lockb                 # Bun lock file
├── eslint.config.js          # ESLint configuration
├── index.html                # Main HTML entry point for Vite
├── package.json              # Project metadata, dependencies, scripts
├── tsconfig.json             # Root TypeScript configuration (references app and node configs)
├── tsconfig.app.json         # TypeScript configuration for the application code
├── tsconfig.node.json        # TypeScript configuration for Node.js specific files (e.g., vite.config.ts)
└── vite.config.ts            # Vite configuration
```

## Key Patterns & Conventions

*   **Component-Based Architecture**: UI is built using a hierarchy of React components.
*   **Feature-Driven Development**: Code related to specific application features is co-located within `src/components/features/`.
*   **UI Primitives & Design System Base**: The `src/components/ui/` directory provides a set of base UI components, often styled with Tailwind CSS.
*   **File-Based Routing**: TanStack Router utilizes the file system to define routes in `src/routes/`. Layout routes (e.g., `_public.tsx`) are used to wrap child routes.
*   **Styling**: Tailwind CSS is the primary styling solution, with `clsx` for dynamic class application.
*   **TypeScript**: Strong typing is enforced throughout the application. Feature-specific types are defined in `[featureName].types.ts`.
*   **API Layer**: Feature-specific API logic is encapsulated in `[featureName].api.ts` files, typically exposing custom hooks built with TanStack Query's `useMutation` or `useQuery`.

## Customization & Next Steps

*   **Update Branding**: Modify logos, color schemes (in Tailwind config), and typography to match your brand.
*   **Develop Features**: Start building out your SaaS application's core features within the `src/components/features/` directory.
*   **Expand UI Kit**: Add more reusable components to `src/components/ui/` as needed.
*   **Review ESLint Configuration**: The `eslint.config.js` provides a solid base. For more advanced type-aware linting, consider the suggestions below.

### Expanding the ESLint configuration

For stricter type-aware lint rules:
```js
// eslint.config.js
// Ensure tseslint is imported: import tseslint from 'typescript-eslint';

export default tseslint.config(
  // ... other configurations like ignores
  {
    extends: [
      // js.configs.recommended, // Keep or adjust based on needs
      // Replace ...tseslint.configs.recommended with one of these for type-aware linting:
      ...tseslint.configs.recommendedTypeChecked,
      // Or for even stricter rules:
      // ...tseslint.configs.strictTypeChecked,
      // Optionally, for stylistic rules:
      // ...tseslint.configs.stylisticTypeChecked,
    ],
    files: ['**/*.{ts,tsx}'], // Ensure this targets your TS/TSX files
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser }, // Ensure browser globals are recognized
      parserOptions: {
        project: ['./tsconfig.app.json', './tsconfig.node.json'], // Adjust if your tsconfig files are different
        tsconfigRootDir: import.meta.dirname,
      },
    },
    // ... plugins and rules
  },
  // ... other parts of your config (e.g., React specific plugins)
);
```

Consider adding React-specific ESLint plugins like `eslint-plugin-react-hooks` and `eslint-plugin-jsx-a11y` for enhanced linting.
```bash
bun add -d eslint-plugin-react-hooks eslint-plugin-jsx-a11y
```
Then, integrate them into your `eslint.config.js`.
