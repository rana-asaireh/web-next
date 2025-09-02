<div style="display: flex; justify-content: center; align-items: center; margin-top: 60px;">
  <img src="https://kabi.ai/wp-content/themes/vesta-child/img/logo.svg" alt="Project Logo" />
</div>

# 🚀 master-web-v2

A modern, multilingual web application foundation built with TypeScript, React, and Next.js.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue)
![React](https://img.shields.io/badge/React-19.0+-61DAFB)
![Next.js](https://img.shields.io/badge/Next.js-15.0+-black)

## 📋 Table of Contents

-   [Overview](#overview)
-   [Key Features](#key-features)
-   [Tech Stack](#tech-stack)
-   [Project Structure](#project-structure)
-   [Getting Started](#getting-started)
-   [Development Standards](#development-standards)
-   [Protected Button](#protected-button)
-   [Internationalization (i18n)](#internationalization-i18n)
-   [Environment Configuration](#environment-configuration)
-   [Available Scripts](#available-scripts)
-   [Building for Production](#building-for-production)
-   [License](#license)
-   [Support](#support)

## 🔍 Overview

`master-web-v2` provides a robust foundation for building scalable, multilingual web applications. It incorporates industry best practices and modern development patterns to accelerate your project's development while maintaining high code quality standards.

## ✨ Key Features

-   **🌐 Multilingual Support**: Built-in internationalization with `next-intl` (English and Arabic)
-   **🧩 Component-Based Architecture**: Modular design for reusability and maintainability
-   **🛡️ Route Guards**: Authentication and authorization protection for secure navigation
-   **⚡ Performance Optimized**: Server-side rendering and dynamic imports
-   **🦴 Skeleton Loading**: Consistent loading states across the application
-   **📱 Responsive Design**: Mobile-first approach with Mantine UI components
-   **🧪 Testing Ready**: Setup for unit and integration tests

## 💻 Tech Stack

-   **Core:**

    -   [TypeScript](https://www.typescriptlang.org/) - Type-safe development
    -   [React](https://reactjs.org/) - UI component library
    -   [Next.js](https://nextjs.org/) - React framework with SSR

-   **UI & Styling:**

    -   [Mantine](https://mantine.dev/) - Modern React component library

-   **Internationalization:**

    -   [next-intl](https://next-intl-docs.vercel.app/) - i18n solution for Next.js

-   **Data Fetching:**
    -   [SWR](https://swr.vercel.app/) - React Hooks for data fetching with stale-while-revalidate strategy
-   **Development Tools:**
    -   npm - Package management
    -   ESLint - Code linting
    -   Prettier - Code formatting

## 📁 Project Structure

```
src/
├── core/                # Core utilities and shared logic
│   ├── utils/           # General utility functions
│   ├── constants/       # Shared constants
│   └── types/           # Shared TypeScript types
│
├── i18n/                # Internationalization configuration
│   ├── i18n-config.ts   # Locale configuration
│   ├── request.ts       # Translation fetching logic
│   └── routing.ts       # Locale-based routing
│
├── components/          # React components
│   ├── common/          # Reusable UI elements
│   ├── layout/          # Layout components
│   └── specific/        # Feature-specific components
│
├── pages/               # Next.js pages
│   ├── api/             # API routes
│   ├── _app.tsx         # Custom App component
│   └── _document.tsx    # Custom Document component
│
├── public/              # Static assets
├── styles/              # Global and component styles
├── hooks/               # Custom React hooks
├── services/            # API service calls
├── tests/               # Unit and integration tests
└── config/              # Application configuration
```

## 🚦 Getting Started

### Prerequisites

-   Node.js (v16.x or higher)
-   npm (v7.x or higher)

### Installation

1. **Clone the repository**

    ```bash
    git clone https://github.com/BLOOVO/master-web-v2.git
    cd master-web-v2
    ```

2. **Install Core Package**

    Generate a GitHub Personal Access Token with scopes: [Generate Token](https://github.com/settings/tokens)

    - `write:packages`
    - `read:user`

    Create `.npmrc` in your project root:

    ```bash
    @bloovo:registry=https://npm.pkg.github.com/
    //npm.pkg.github.com/:_authToken=<your_token_here>
    ```

3. **Install dependencies**

    ```bash
    npm install
    ```

4. **Configure environment variables**

    Create a `.env.development` file in the root directory:

    ```
    NEXT_PUBLIC_API_SERVER=http://{__ENVCLIENTHOST__ ex: localhost:8001}/api
    GOOGLE_MAPS_API_KEY=__GOOGLE_MAP_API_KEY__
    NEXT_PUBLIC_FRONTEND_ENV=http://{FE_PORT ex: localhost:3000}
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=__GOOGLEMAPSKEY__
    NEXT_PUBLIC_RECAPTCHA_API_KEY=__RECAPTCHA_API_KEY__
    NEXT_PUBLIC_ENABLE_PLUGIN_LOGS=__ENABLE_PLUGIN_LOGS__
    ```

5. **Start the development server**

    ```bash
    npm run dev
    ```

6. **Access the application**

    Open your browser and navigate to `http://localhost:3000`

## 📐 Development Standards

### Required Implementation Patterns

To ensure consistency and enhance user experience across the application, follow these standards when developing:

#### Route Guards

-   Every module **must** implement route guards for protected routes
-   Use the centralized guard logic from the `_lib` directory
-   Example:

    ```typescript
    import {withAuthGuard} from '_lib/guards';

    export default withAuthGuard(MyProtectedComponent);
    ```

#### Skeleton Loading

-   Each data-fetching component **must** include a skeleton loader
-   Use consistent loading patterns for improved UX
-   Example:
    ```tsx
    {
    	isLoading ? <UserProfileSkeleton /> : <UserProfile data={userData} />;
    }
    ```

### Setup Guidelines

Look for `SETUP::` comments in the codebase to find incomplete sections that need configuration:

-   Placeholder API calls
-   Missing environment variables
-   Route guard integrations

# 🧭 Route Constants

## Overview

Route constants provide a centralized way to manage navigation paths throughout the application. Following our established patterns ensures consistent routing behavior and reduces maintenance overhead.

## 📐 Usage Guidelines

### ✅ Recommended: Function-Based Route Constants

When a route depends on user type or other conditions, implement function-based route constants that accept parameters:

```typescript
JOBS_LIST: (userType?: UserType | undefined): string => {
	switch (userType) {
		case USER_TYPE.ADMIN:
			return '/jobs/admin-list';
		default:
			return '/jobs/list';
	}
};
```

**Correct Implementation:**

```typescript
// The function handles the conditional logic internally
const jobsListRoute = JOBS_ROUTES.JOBS_LIST(userData?.type);
```

**Benefits:**

-   ♻️ Encapsulates routing logic in one place
-   🛠️ Reduces duplicate conditional logic throughout the application
-   🧹 Makes code more maintainable and less error-prone
-   📦 Centralizes route-specific business rules

### ❌ Anti-Pattern: Conditional Logic Outside Route Constants

**Avoid This Pattern:**

```typescript
// Don't implement routing this way
const topKeywordsSearchPage = isUserAdmin
	? ADMIN_ROUTES.TOP_ADMIN_KEYWORDS_SEARCH
	: DASHBOARD_ROUTES.TOP_KEYWORDS_SEARCH;
```

**Problems:**

-   🔄 Duplicates routing logic across components
-   🐛 Makes route changes more difficult to maintain
-   ⚠️ Increases the chance of inconsistencies
-   📝 Violates the DRY (Don't Repeat Yourself) principle

## 📋 Implementation Checklist

When adding or modifying routes:

1. Add route constants to the appropriate constants file in `core/constants`
2. For conditional routes, implement as functions with appropriate parameters
3. Use TypeScript for type safety and better IDE support
4. Update any documentation references to the routes

By following these standards, we ensure our routing remains consistent and maintainable as the application grows.

## 🔒 Protected Button

### Overview

The `KbProtected` component allows you to restrict UI elements based on user permissions, roles and types. This ensures that only authorized users can access specific functionality.

### Usage Example

```tsx
import {KbProtected} from '@bloovo/web-core/ui';
import {USER_PERMISSIONS, USER_TYPE} from 'core/constants';
import {KbButton} from 'components/common/KbButton';

function DashboardControls() {
	const {t} = useTranslation();
	const [loading, setLoading] = useState(false);

	const exportData = async () => {
		setLoading(true);
		// Export logic here
		setLoading(false);
	};

	return (
		<KbProtected
			requiredPermissions={[
				USER_PERMISSIONS.VIEW_DASHBOARD,
				USER_PERMISSIONS,
				EXPORT_DASHBOARD_REPORT
			]}
			requiredRoles={[
				FIXED_ROLES_KEYS.RECRUITER.key,
				FIXED_ROLES_KEYS.HIRING_MANAGER.key
			]}
			allowedUserTypes={[USER_TYPE.ADMIN]}
			hasPermission={hasPermission}
			hasRole={hasRole}
			isAllowedUserTypeToPerformAction={isAllowedUserTypeToPerformAction}
		>
			<KbButton
				schema={{
					...getDashboardReportButtonSchema({
						t
					}),
					loading
				}}
				onClick={exportData}
			/>
		</KbProtected>
	);
}
```

#### Props

| Prop                               | Type        | Description                                                              |
| ---------------------------------- | ----------- | ------------------------------------------------------------------------ |
| `requiredPermissions`              | `string[]`  | Array of permission keys required to access the component                |
| `requiredRoles`                    | `string[]`  | Array of roles keys required to access the component                     |
| `allowedUserTypes`                 | `string[]`  | Array of user types allowed to access the component                      |
| `hasPermission`                    | `function`  | A function that checks if the user has the required permissions.         |
| `hasRole`                          | `function`  | A function that checks if the user has the required roles.               |
| `isAllowedUserTypeToPerformAction` | `function`  | A function that checks if the user type is allowed to perform the action |
| `children`                         | `ReactNode` | The UI element(s) to render when permissions are satisfied               |

## 🌐 Internationalization (i18n)

### Supported Locales

-   `en` (English) - Default
-   `ar` (Arabic) - Right-to-left support

### Adding a New Locale

1. Update the `locales` array in `src/i18n/i18n-config.ts`
2. Add translation files for the new locale
3. Update routing configuration in `src/i18n/routing.ts`

### Usage Example

```tsx
import {useTranslations} from 'next-intl';

function MyComponent() {
	const t = useTranslations('MyComponent');

	return <h1>{t('title')}</h1>;
}
```

## ⚙️ Environment Configuration

The application uses different environment files:

-   `.env.development` - Development environment
-   `.env.production` - Production environment

### Required Variables

| Variable                       | Description                           | Example                   |
| ------------------------------ | ------------------------------------- | ------------------------- | --- | ----------- |
| NEXT_PUBLIC_API_SERVER         | API server URL                        | http://localhost:8001/api |
| GOOGLE_MAPS_API_KEY            | Google Maps API key                   | YOUR_API_KEY              |
| NEXT_PUBLIC_FRONTEND_ENV       | Frontend URL                          | http://localhost:3000     |
| NEXT_PUBLIC_RECAPTCHA_API_KEY  | reCAPTCHA site key                    | YOUR_SITE_KEY             |
| NEXT_PUBLIC_ENABLE_PLUGIN_LOGS | Enable logging in console for plugins | **ENABLE_PLUGIN_LOGS**    |     | false false |

## 📜 Available Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build for production     |
| `npm start`     | Start production server  |
| `npm run lint`  | Run code linting         |

## 🚢 Building for Production

```bash
npm run build
npm start
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For questions, support, or feedback:

-   Open an issue on GitHub
-   Contact [ihab-haji](https://github.com/ihab-haji)
