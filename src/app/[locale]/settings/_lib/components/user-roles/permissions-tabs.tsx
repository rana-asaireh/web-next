'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {IPermissionsTabsProps} from '@settings/_lib/models/permissions.interface';
import {PermissionCategoryGrid} from './permission-category-grid';
import {PermissionContent} from './permission-content';
import {usePermissionsTabs} from '../../hooks/user-roles/use-permissions-tabs';

export const PermissionsTabs = ({
	field,
	permissions,
	getGroupedPermissions,
	isViewMode
}: IPermissionsTabsProps): React.ReactElement => {
	const t = useTranslations('user_roles_settings');
	const {activeTab, setActiveTab, getActivePermissions, onSinglePermissionCheckboxChange} = usePermissionsTabs({
		permissions,
		field
	});

	return (
		<>
			<PermissionCategoryGrid
				permissions={permissions}
				activeTab={activeTab}
				setActiveTab={setActiveTab}
				t={t}
				field={field}
			/>

			<PermissionContent
				permissions={getActivePermissions}
				getGroupedPermissions={getGroupedPermissions}
				field={field}
				handleCheckboxChange={onSinglePermissionCheckboxChange}
				t={t}
				isViewMode={isViewMode}
			/>
		</>
	);
};
