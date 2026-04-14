
<div style="display: flex; justify-content: center; align-items: center; margin-top: 60px;">
  <img src="https://kabi.ai/wp-content/themes/vesta-child/img/logo.svg" alt="Project Logo" />
</div>
  
# 🚀 master-web-v2

A modern, multilingual web application foundation built with TypeScript, React, and Next.js.

![License](https://img.shields.io/badge/license-MIT-blue.svg) ![TypeScript](https://img.shields.io/badge/TypeScript-6.0+-blue) ![React](https://img.shields.io/badge/React-19.0+-61DAFB) ![Next.js](https://img.shields.io/badge/Next.js-16.0+-black)

## 📋 Table of Contents

-   [Overview](#overview)
-   [Key Features](#key-features)
-   [Tech Stack](#tech-stack)
-   [Getting Started](#getting-started)
-   [Project Structure](#project-structure)
-   [Development Standards](#development-standards)
-   [Route Constants](#route-constants)
-   [Permission System & Guards](#permission-system--guards)
-   [Authorization & Storage System](#authorization--storage-system)
-   [Creating a New Page](#creating-a-new-page)
-   [Internationalization (i18n)](#internationalization-i18n)
-   [Environment Configuration](#environment-configuration)
-   [License & Support](#license--support)

---

## 🔍 Overview

`master-web-v2` provides a robust foundation for building scalable, multilingual web applications. It incorporates industry best practices and modern development patterns to accelerate your project's development while maintaining high code quality standards.

---

## ✨ Key Features

-   **🌐 Multilingual Support**: Built-in internationalization with `next-intl` (English and Arabic)
-   **🧩 Component-Based Architecture**: Modular design for reusability and maintainability
-   **🛡️ Route Guards**: Authentication and authorization protection for secure navigation
-   **⚡ Performance Optimized**: Server-side rendering and dynamic imports
-   **🦴 Skeleton Loading**: Consistent loading states across the application
-   **📱 Responsive Design**: Mobile-first approach with Mantine UI components
-   **🧪 Testing Ready**: Setup for unit and integration tests (not implemented yet)

---

## 💻 Tech Stack

| Category | Technologies |
| --- | --- |
| **Core** | [TypeScript](https://www.typescriptlang.org/), [React](https://reactjs.org/), [Next.js](https://nextjs.org/) |
| **UI & Styling** | [Mantine](https://mantine.dev/) |
| **Internationalization** | [next-intl](https://next-intl-docs.vercel.app/) |
| **Data Fetching** | [SWR](https://swr.vercel.app/) |
| **Development Tools** | npm, ESLint, Prettier |

---

## 🚦 Getting Started

### Prerequisites

-   Node.js (v18.x or higher)
-   npm (v9.x or higher)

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
    NEXT_PUBLIC_API_SERVER=http://dev-staging.hyrddsa.com/api
    NEXT_PUBLIC_INTERNAL_API_SERVER=http://dev-staging.hyrddsa.com/api
    NEXT_PUBLIC_FRONTEND_ENV=http://localhost:3000
    NEXT_PUBLIC_USER_ENCRYPTION_KEY=FoCKvdLslUuB4y3EZlKate7XGottHski1LmyqJHvUhs=
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSyDeJNGdrnjb-ZoO9A44TsnFOWl9TcOEacE
    NEXT_PUBLIC_RECAPTCHA_API_KEY=6LfvIXYcAAAAAMeWmzy5MajN9LK7sLBbbe6cZpM5
    NEXT_PUBLIC_ENABLE_SEARCH_ENGINE=false
    NEXT_PUBLIC_CLOUDFLARE_RECAPTCHA_API_KEY=0x4AAAAAAAjq4qgk1Jom7zjf
    NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID==GTM-M4LN5679
    NEXT_PUBLIC_ALLOWED_OUTER_PAGES_ROUTES=true
    ```

5. **Start the development server**

    ```bash
    npm run dev
    ```

6. **Access the application** at `http://localhost:3000`

---

## 📁 Project Structure

```
src/
├── app/                           # Next.js 16+ App Router
│   ├── [locale]/                  # Internationalized routes
│   │   ├── globals.css            # Global styles
│   │   ├── layout.tsx             # Root layout component
│   │   ├── loading.tsx            # Loading UI
│   │   ├── page.tsx               # Home page
│   │   ├── (core-adapter)/        # Core adapter components
│   │   │   └── _lib/
│   │   │       ├── components/    # Shared UI components
│   │   │       ├── constant/      # Core constants
│   │   │       ├── hooks/         # Core hooks
│   │   │       ├── model/         # Type definitions
│   │   │       ├── styles/        # Core styles
│   │   │       ├── translations/  # Core translations
│   │   │       └── utils/         # Core utilities
│   │   └── [module-name]/         # Feature modules (auth, dashboard, jobs, settings, etc.)
│   └── next-api/                  # API routes
│       └── cookie/route.ts
│
├── i18n/                          # Internationalization configuration
│   ├── i18n-config.ts             # Locale configuration
│   ├── request.ts                 # Translation fetching logic
│   ├── routing.ts                 # Locale-based routing
│   └── utils/i18n.ts              # i18n utilities
│
├── providers/                     # React context providers
│   ├── current-user-provider.tsx  # User context
│   ├── settings-provider.tsx      # Settings context
│   └── socket-provider.tsx        # Socket.IO provider
│
├── socket/                        # WebSocket configuration
│   ├── socket.ts                  # Socket client setup
│   └── socket-channels.ts         # Socket channel constants
│
├── middleware.ts                  # Global middleware
└── scripts.js                     # Utility scripts
```

### 🏗️ Module Architecture

Each module follows a consistent structure pattern:

```
module-name/
├── layout.tsx                     # Module layout (if needed)
├── page.tsx                       # Main page component (if applicable)
├── error.tsx                      # Module error boundary (some modules)
├── _lib/                          # Module shared resources
│   ├── route-guards.ts            # Central guard definitions
│   ├── components/                # Module-specific components
│   ├── constants/                 # Module constants & routes
│   ├── hooks/                     # Module-specific hooks
│   ├── models/                    # TypeScript interfaces
│   ├── permissions/               # Permission logic
│   ├── styles/                    # Module styles
│   ├── translations/              # Module translations
│   └── utils/                     # Module utilities
├── _guards/                       # Module-level guards (some modules)
├── (route-groups)/                # Nested layout groups
└── [sub-features]/                # Feature subdirectories
```

### Guards File Structure

```
src/app/[locale]/module/
├── _lib/
│   ├── route-guards.ts              # Central guard definitions
│   ├── permissions/                 # Permission logic
│   │   └── module.permissions.ts
│   └── constants/
│       └── routes.constants.ts      # Route definitions
└── page-name/
    ├── page.tsx
    └── _guards/
        └── guard.ts                 # Page-specific guard
```

## 📐 Development Standards

### Skeleton Loading

Each data-fetching component **must** include a skeleton loader for consistent UX:

```tsx
{
	isLoading ? <UserProfileSkeleton /> : <UserProfile data={userData} />;
}
```

---

## 🧭 Route Constants

Route constants provide a centralized way to manage navigation paths throughout the application.

### ✅ Recommended: Function-Based Route Constants

When a route depends on user type or other conditions, use function-based route constants:

```typescript
JOBS_LIST: (userType?: UserType | undefined): string => {
	switch (userType) {
		case USER_TYPE.ADMIN:
			return '/jobs/admin-list';
		default:
			return '/jobs/list';
	}
};

// Usage
const jobsListRoute = JOBS_ROUTES.JOBS_LIST(userData?.type);
```

**Benefits:**

-   ♻️ Encapsulates routing logic in one place
-   🛠️ Reduces duplicate conditional logic
-   🧹 Makes code more maintainable
-   📦 Centralizes route-specific business rules

### ❌ Anti-Pattern: Avoid This

```typescript
// DON'T do this - duplicates logic across components
const topKeywordsSearchPage = isUserAdmin
	? ADMIN_ROUTES.TOP_ADMIN_KEYWORDS_SEARCH
	: DASHBOARD_ROUTES.TOP_KEYWORDS_SEARCH;
```

---

## 🔒 Permission System & Guards

The application uses a centralized permission system with three core concepts:

1. **Permission Objects (IKbProtectedItem)**: Standardized structure for defining access control
2. **Permission Functions**: Functions that evaluate user access based on various criteria
3. **Guard Functions**: Route-level functions that determine page accessibility

### IKbProtectedItem Interface

```typescript
interface IKbProtectedItem {
	requiredPermissions?: string[]; // Specific permissions needed (simple permission check)
	requiredRoles?: string[]; // Required user roles
	allowedUserTypes?: string[]; // Allowed user types (ADMIN, JOBSEEKER, etc.)
	isVisible?: boolean; // Complex logic flag (use when combining multiple conditions)
}
```

> ⚠️ **Important**: Don't use `isVisible` with just `hasPermissions()` alone - that's already handled by `requiredPermissions`. Use `isVisible` only when you need to combine multiple conditions.

---

### Step-by-Step: Implementing Permission & Guards

Follow this order when implementing permissions for a new feature:

#### Step 1: Define Route Constants

First, define where your page will live:

```typescript
// src/app/[locale]/(protected)/settings/_lib/constants/routes.constants.ts
export const RECRUITMENT_ROUTES = {
	// ... existing routes
	RECRUITMENT_SETTINGS: '/settings/recruitment',
	RECRUITMENT_EDIT: '/settings/recruitment/edit/[id]'
};

// For dynamic routes, add to the array
export const SETTINGS_DYNAMIC_ROUTES = [SETTINGS_ROUTES.RECRUITMENT_EDIT];
```

#### Step 2: Define Permission Constants

Add the permission keys that will be checked:

```typescript
// src/app/[locale]/(protected)/(users)/_lib/constants/user-permissions.constant.ts
export const USER_PERMISSIONS = {
	// ... existing permissions
	RECRUITMENT_SETTINGS_VIEW: 'recruitment_settings_view',
	RECRUITMENT_SETTINGS_EDIT: 'recruitment_settings_edit'
};
```

#### Step 3: Create Permission Functions

Create permission functions that return `IKbProtectedItem`. Choose the right approach based on complexity:

```typescript
// src/app/[locale]/(protected)/settings/_lib/permissions/settings.recruitment.permissions.ts
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {USER_TYPE} from '@users/_lib/constants/user-type.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const RECRUITMENT_PERMISSIONS = {
    /**
     * ✅ SIMPLE CASE: Only permission check needed
     * Use requiredPermissions - don't use isVisible with just hasPermissions
     */
    canEditRecruitmentSettings: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
        requiredPermissions: [USER_PERMISSIONS.RECRUITMENT_SETTINGS_EDIT]
    }),

    /**
     * ✅ COMPLEX CASE: Multiple conditions combined
     * Use isVisible when combining: permissions + user type + website settings
     */
    canViewRecruitmentPage: ({
        user,
        websiteSettings
    }: {
        user: IUserFullData;
        websiteSettings: IWebsiteSettings;
    }): IKbProtectedItem => {
        const isEmployer = user?.type === USER_TYPE.EMPLOYER;
        const isRecruitmentEnabled = websiteSettings?.enableRecruitmentModule;
        const hasRequiredPermission = hasPermissions({
            requiredPermissions: [USER_PERMISSIONS.RECRUITMENT_SETTINGS_VIEW],
            userPermissions: user?.permissions || []
        });

        return {
            // isVisible combines ALL conditions
            isVisible: isEmployer && isRecruitmentEnabled && hasRequiredPermission,
        };
    },

    /**
     * ✅ COMPLEX CASE: User type + permissions (if one if them true , allow access)
     */
    canManageJobTemplates: ({user}: {user: IUserFullData}): IKbProtectedItem => {
        const isAdminOrEmployer = [USER_TYPE.ADMIN, USER_TYPE.EMPLOYER].includes(user?.type);
        const hasPermission = hasPermissions({
            requiredPermissions: [USER_PERMISSIONS.JOB_TEMPLATE_MANAGE],
            userPermissions: user?.permissions || []
        });

        return {
            isVisible: isAdminOrEmployer && hasPermission,
            requiredPermissions: [USER_PERMISSIONS.JOB_TEMPLATE_MANAGE],
            allowedUserTypes: [USER_TYPE.ADMIN, USER_TYPE.EMPLOYER]
        };
    },
```

#### Step 4: Create Page Guard Function

Create the guard that protects the route:

```typescript
// src/app/[locale]/(protected)/settings/recruitment/_guards/guard.ts
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {RECRUITMENT_PERMISSIONS} from '@settings/_lib/permissions/settings.recruitment.permissions';

/**
 * Guard function for recruitment settings page
 * Returns boolean - used by middleware for route protection
 */
export const isAllowedToAccessRecruitmentSettings = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings: IWebsiteSettings;
}): boolean => {
	if (!user) return false;

	const {isVisible} = RECRUITMENT_PERMISSIONS.canViewRecruitmentPage({
		user,
		websiteSettings
	});

	return !!isVisible;
};
```

#### Step 5: Register in Route Guards Container

Register your guard in the module's route-guards file:

```typescript
// src/app/[locale]/(protected)/settings/_lib/route-guards.ts
import {IGuards} from '@auth/_lib/models/guard.interface';
import {RECRUITMENT_ROUTES} from './constants/routes.constants';
import {isAllowedToAccessRecruitmentSettings} from '../recruitment/_guards/guard';

export const SETTINGS_GUARDS: IGuards = {
	// ... existing guards
	[RECRUITMENT_ROUTES.RECRUITMENT_SETTINGS]: (user, websiteSettings) =>
		isAllowedToAccessRecruitmentSettings({user, websiteSettings})
};
```

#### Step 6: Use KbProtected in Components

Apply permissions to UI elements:

```tsx
import {KbProtected} from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {RECRUITMENT_PERMISSIONS} from '@settings/_lib/permissions/settings.recruitment.permissions';

function RecruitmentSettingsPage() {
	const {userFullData} = useCurrentUserContext();
	const {settings} = useWebsiteSettings();

	return (
		<div>
			<h1>Recruitment Settings</h1>

			{/* use spread with permission function */}
			<KbProtected {...RECRUITMENT_PERMISSIONS.canManageJobTemplates({user: userFullData})}>
				<JobTemplatesSection />
			</KbProtected>

			{/* ✅ Complex case with website settings */}
			<KbProtected
				{...RECRUITMENT_PERMISSIONS.canAccessPremiumFeatures({
					user: userFullData,
					websiteSettings: settings
				})}
			>
				<PremiumFeaturesPanel />
			</KbProtected>
		</div>
	);
}
```

---

## 🔐 Authorization & Storage System

The application implements a comprehensive authentication and authorization system with multiple layers of security and data persistence.

### 🍪 Cookie Management

The system uses HTTP-only cookies for secure authentication token storage:

#### Cookie API Endpoints

We Use the following API endpoints for cookie management: these endpoints are defined in `src/app/next-api/cookie/route.ts`

-   **GET** `/next-api/cookie?cookieName=COOKIE_NAME` - Retrieve cookie value
-   **POST** `/next-api/cookie` - Set cookie with payload `{cookieName, cookieValue}`
-   **DELETE** `/next-api/cookie?cookieName=COOKIE_NAME` - Remove cookie

#### Cookie Types

| Cookie Name    | Purpose                            | Expiration          |
| -------------- | ---------------------------------- | ------------------- |
| `CURRENT_USER` | Stores user authentication data    | Session/Remember Me |
| `NEXT_LOCALE`  | Current user's language preference | Persistent          |

#### Usage Example

```typescript
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';

// Set user cookie
const fetchUserLightData = async () => {
	const {data: user} = await kbFetch<{data: IUserLightData}>(
		'/next-api/cookie?cookieName=CURRENT_USER',
		{},
		process.env.NEXT_PUBLIC_FRONTEND_ENV
	);
	setUserLightData(user);
	setLoadingLightData(false);
};

// Remove user cookie
const removeUserCookie = async () => {
	await fetchServerApi({
		url: '/next-api/cookie?cookieName=CURRENT_USER',
		options: {method: 'DELETE'},
		baseApi: process.env.NEXT_PUBLIC_FRONTEND_ENV
	});
};
```

### 📦 Storage Management

#### Local Storage Integration

The system synchronizes data between cookies and localStorage for Angular project compatibility:

```typescript
import {
	setUserDataStorage,
	removeUserDataFromStorage,
	hasUserInStorage
} from '@core-adapter/_lib/utils/client-storage-managment';

// Store user data in localStorage or sessionStorage based on remember flag
setUserDataStorage({
	remember: true,
	user: userData
});

// Check if user exists in storage
const userExists = hasUserInStorage();

// Remove user data from localStorage/sessionStorage
removeUserDataFromStorage();
```

#### Storage Utilities

```typescript
import {
	getLocalStorage,
	setLocalStorage,
	setSessionStorage,
	getSessionStorage,
	removeLocalStorage,
	removeSessionStorage
} from '@bloovo/web-core/utils';

// Generic storage operations
const userData = getLocalStorage({key: 'user_data'});
setLocalStorage({key: 'settings', data: userSettings});
```

### 🛡️ Middleware Protection

The middleware handles route protection and user authentication:

```typescript
// src/middleware.ts
const middleware = async (request: NextRequest) => {
	const currentUserCookie = request.cookies.get('CURRENT_USER')?.value;
	const currentUser = JSON.parse(currentUserCookie ?? 'null') as IUserLightData;
	const isAuthenticated = !!currentUser?.accessToken;

	// Protect routes based on authentication status
	if (isProtectedRoute && !isAuthenticated) {
		return redirectToPage({
			url,
			locale,
			target: ROUTES.LOGIN
		});
	}

	return handleI18nRouting(request);
};
```

### 👤 User Context Provider

The `UserProvider` manages user state and synchronization across the application:

```tsx
import {useCurrentUserContext} from '@/providers/current-user-provider';

function MyComponent() {
	const {userFullData, loading, permissions} = useCurrentUserContext();

	if (loading) return <PageLoading />;

	return (
		<div>
			<h1>Welcome, {userFullData?.name}!</h1>
			<p>Permissions: {permissions.join(', ')}</p>
		</div>
	);
}
```

### 🔄 Storage Synchronization

The system maintains synchronization between tabs and sessions:

```typescript
// Automatic sync check on visibility change
const syncCookieWithStorage = async () => {
	if (userLightData && !hasUserInStorage()) {
		await removeUserCookie();
		window.location.reload(); // Force re-authentication
	}
};

// Listen for tab focus changes
useEffect(() => {
	const handleVisibilityChange = () => {
		if (document.visibilityState === 'visible') {
			syncCookieWithStorage();
		}
	};

	document.addEventListener('visibilitychange', handleVisibilityChange);
	return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
}, [userLightData]);
```

### 🎯 Best Practices

#### ✅ Do's

-   Always use the cookie API for authentication tokens
-   Synchronize localStorage with cookies for compatibility
-   Handle token refresh automatically in API calls
-   Clear all user data on logout
-   Check authentication status in middleware
-   Use proper TypeScript interfaces for user data

#### ❌ Don'ts

-   Don't store sensitive data in plain localStorage
-   Don't bypass the cookie API for authentication
-   Don't forget to clear caches on logout
-   Don't hardcode authentication logic in components
-   Don't ignore token expiration handling

---

## 🚀 Creating a New Page

### Step 1: Create Page Structure

```
src/app/[locale]/[module]/[page-name]/
├── page.tsx
├── _guards/
│   └── guard.ts
└── _lib/ (if needed for complex pages)
```

```tsx
// src/app/[locale]/(protected)/settings/new-feature/page.tsx
'use client';

import React from 'react';
import NewFeatureComponent from './components/new-feature-component';

const NewFeaturePage = () => {
	return <NewFeatureComponent />;
};

export default NewFeaturePage;
```

**📋 For List Pages**: If your page displays a list of items, use `KbPrimaryListLayout` for consistent layout and functionality:

```tsx
// src/app/[locale]/(protected)/settings/users/page.tsx
'use client';

import React from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import UsersList from './components/users-list';

const UsersListPage = () => {
	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<AddUserButton />}
			filterSchemaProps={filterConfig}
			error={error}
			page={page}
			pages={pages}
			isLoading={loading}
			totalDocs={users.length}
			searchCustomConfigs={{customSearchKey: 'search'}}
			searchResetConfig={{
				keysToRevalidate: [GET_USERS_LIST_API],
				resetButtonSize: 'md',
				keepQueryParams: ['role']
			}}
		>
			<UsersList />
		</KbPrimaryListLayout>
	);
};

export default UsersListPage;
```

### Step 2: Follow Permission System Steps

Follow the [Permission System & Guards](#permission-system--guards) section steps 1-6 to:

1. Define route constants
2. Define permission constants
3. Create permission functions
4. Create page guard function
5. Register in route guards container
6. Apply permissions in UI components

### Step 3: Add Navigation Menu Item (Optional)

```typescript
// src/app/[locale]/(protected)/settings/_lib/constants/sub-menu-items.ts
export const getSettingsSubMenuItems = ({user, t, websiteSettings}) => {
	return [
		// ... existing items
		{
			label: t('new_feature'),
			route: SETTINGS_ROUTES.NEW_FEATURE,
			routesToActivate: [SETTINGS_ROUTES.NEW_FEATURE],
			...NEW_FEATURE_PERMISSIONS.canViewNewFeaturePage({user, websiteSettings})
		}
	];
};
```

---

## 🌐 Internationalization (i18n)

### Supported Locales

-   `en` (English) - Default
-   `ar` (Arabic) - Right-to-left support

### Adding a New Locale

1. Update the `locales` array in `src/i18n/i18n-config.ts`
2. Add translation files for the new locale
3. Update routing configuration in `src/i18n/routing.ts`

### Usage

```tsx
import {useTranslations} from 'next-intl';

function MyComponent() {
	const t = useTranslations('MyComponent');
	return <h1>{t('title')}</h1>;
}
```

---

## ⚙️ Environment Configuration

The application uses different environment files:

| File               | Purpose                 |
| ------------------ | ----------------------- |
| `.env.development` | Development environment |
| `.env.production`  | Production environment  |

---

## 📄 License & Support

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

**For questions, support, or feedback:**

-   Open an issue on GitHub
-   Contact [ihab-haji](https://github.com/ihab-haji)
