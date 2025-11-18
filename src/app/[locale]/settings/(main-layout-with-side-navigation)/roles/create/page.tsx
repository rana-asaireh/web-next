'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {usePermissionsForm} from '@settings/_lib/hooks/user-roles/use-permissions-form';
import {PermissionsForm} from '@settings/_lib/components/user-roles/permissions-form';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';

const CreateRolePage = (): React.ReactNode => {
	const t = useTranslations('user_roles_settings');
	const {
		form,
		getPermissionCategories,
		getGroupedPermissions,
		isLoading,
		isSubmitDisabled,
		handleSubmit
	} = usePermissionsForm();

	const backRoute = getRouteWithLocale({
		route: SETTINGS_ROUTES.USER_ROLES
	});

	return (
		<>
			<KbBackWithTitle
				title={t('create_new_role')}
				withBack
				route={backRoute}
			/>
			<PermissionsForm
				form={form}
				permissions={getPermissionCategories}
				getGroupedPermissions={getGroupedPermissions}
				isLoading={isLoading}
				isSubmitDisabled={isSubmitDisabled}
				handleSubmit={handleSubmit}
			/>
		</>
	);
};

export default CreateRolePage;
