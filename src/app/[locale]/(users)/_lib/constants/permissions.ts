import {ElementType} from 'react';
import {
	IconDashboard,
	IconSettings,
	IconUserSearch,
	IconBriefcase
} from '@tabler/icons-react';

export const PERMISSIONS_GROUPS_ICONS_MAP: Record<string, ElementType> = {
	dashboard: IconDashboard,
	'company-profile': IconBriefcase,
	'candidate-search': IconUserSearch,
	settings: IconSettings,
	jobs: IconBriefcase,
	applications: IconBriefcase
};
