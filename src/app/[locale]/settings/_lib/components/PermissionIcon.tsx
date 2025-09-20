'use client';

import React from 'react';
import {
	IconBuilding,
	IconDatabase,
	IconKey,
	IconLayoutDashboard,
	IconSettings,
	IconUser,
	IconUserCog,
	IconUsers
} from '@tabler/icons-react';

const iconsMaper: Record<string, React.ElementType> = {
	'ri-user-settings-line': IconUserCog,
	'ri-user-4-line': IconUsers,
	'ri-database-2-line': IconDatabase,
	'ri-dashboard-line': IconLayoutDashboard,
	'ri-settings-3-line': IconSettings,
	'ri-user-3-line': IconUser,
	'ri-building-fill': IconBuilding
};

export const PermissionIcon = ({icon}: {icon: string}): React.ReactElement => {
	const IconComponent = iconsMaper[icon] || IconKey;

	return (
		<IconComponent color="var(--mantine-color-primary-filled)" size={22} />
	);
};
