/**
 * Layout-related constants for settings pages
 */

import {SETTINGS_ROUTES} from './routes.constants';

/**
 * Routes that should not display the sub-sidebar (settings menu)
 * These routes will hide the settings submenu navigation
 */
export const ROUTES_WITHOUT_SUB_SIDEBAR = [
	SETTINGS_ROUTES.AUDIT_LOG_SETTINGS,
	SETTINGS_ROUTES.AUDIT_LOG_SECURITY_SETTINGS
];
