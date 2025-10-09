'use client';

import React, {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {usePermissionsForm} from '@settings/_lib/hooks/user-roles/use-permissions-form';
import {PermissionsForm} from '@settings/_lib/components/user-roles/permissions-form';
import {useParams} from 'next/navigation';
import {KbBackWithTitle} from '@/app/[locale]/(core-adapter)/_lib/components/kb-back-with-title/kb-back-with-title';

const UpdateRolePage = (): ReactNode => {
	const {id} = useParams();
	const t = useTranslations('user_roles_settings');
	const {
		form,
		getPermissionCategories,
		getGroupedPermissions,
		isLoading,
		role,
		isSubmitDisabled,
		handleSubmit
	} = usePermissionsForm({
		id: id as string
	});

	return (
		<>
			<KbBackWithTitle title={t('update_role')} withBack />
			<PermissionsForm
				form={form}
				permissions={getPermissionCategories}
				getGroupedPermissions={getGroupedPermissions}
				isLoading={isLoading}
				isUpdate
				id={id as string}
				role={role}
				isSubmitDisabled={isSubmitDisabled}
				handleSubmit={handleSubmit}
			/>
		</>
	);
};

export default UpdateRolePage;
