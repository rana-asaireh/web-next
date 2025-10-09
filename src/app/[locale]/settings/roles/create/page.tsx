'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {usePermissionsForm} from '@settings/_lib/hooks/user-roles/use-permissions-form';
import {PermissionsForm} from '@settings/_lib/components/user-roles/permissions-form';
import {KbBackWithTitle} from '@/app/[locale]/(core-adapter)/_lib/components/kb-back-with-title/kb-back-with-title';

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

	return (
		<>
			<KbBackWithTitle title={t('create_new_role')} withBack />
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
