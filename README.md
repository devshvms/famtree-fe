# FamTree Frontend

A comprehensive family tree management system built with React, TypeScript, and modern web technologies.

## Features

- **Authentication System**
  - Login with email/password
  - Tenant registration with admin account creation
  - First-time login flow with PIN and OTP verification
  - JWT-based authentication

- **Multi-Tenant Support**
  - Complete data isolation between families
  - Role-based access control (Tenant Admin, Standard User, Guest Viewer)
  - User management for admins

- **Dashboard**
  - Role-specific dashboards for Tenant Admin and Standard User
  - Quick access to family tree, profile, and management features
  - Empty layouts ready for 3D family tree visualization

- **Informational Pages**
  - About, Contact, FAQ, Documentation
  - Terms & Conditions, Privacy Policy
  - Pricing page (feature-flagged)

- **Theme System**
  - Matrix theme (futuristic, green-on-black)
  - Clean theme (light, modern)
  - Theme toggle in navigation

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Routing
- **Axios** - HTTP client
- **TailwindCSS** - Styling
- **Lucide React** - Icons

## Project Structure
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
