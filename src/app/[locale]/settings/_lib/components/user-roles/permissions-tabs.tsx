'use client';

import React, {useMemo, useState} from 'react';
import {useTranslations} from 'next-intl';
import {
	IPermission,
	IPermissionCategory
} from '@settings/_lib/models/permissions.interface';
import {PermissionCategoryGrid} from './permission-category-grid';
import {PermissionContent} from './permission-content';

interface IPermissionsTabsProps {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	field: any;
	permissions: IPermissionCategory[];
	groupedPermissions: Record<string, Record<string, IPermission[]>>;
}

export const PermissionsTabs = ({
	field,
	permissions,
	groupedPermissions
}: IPermissionsTabsProps): React.ReactElement => {
	const t = useTranslations('user_roles_settings');
	const [activeTab, setActiveTab] = useState(
		permissions.length > 0 ? permissions[0].key : ''
	);

	const activePermissions = useMemo(
		() => permissions.filter((p) => p.key === activeTab),
		[activeTab, permissions]
	);

	const handleCheckboxChange = (
		val: React.SetStateAction<{value: string[]}>
	) => {
		if (typeof val !== 'function') {
			field.onChange(val.value);
		}
	};

	return (
		<>
			<PermissionCategoryGrid
				permissions={permissions}
				activeTab={activeTab}
				setActiveTab={setActiveTab}
				t={t}
			/>

			<PermissionContent
				permissions={activePermissions}
				activeTab={activeTab}
				groupedPermissions={groupedPermissions}
				field={field}
				handleCheckboxChange={handleCheckboxChange}
				t={t}
			/>
		</>
	);
};
