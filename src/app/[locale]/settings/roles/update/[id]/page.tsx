'use client';

import React, {ReactNode} from 'react';
import {Flex, Text} from '@mantine/core';
import {KbBack} from '@/app/[locale]/(core-adapter)/_lib/components/kb-back/kb-back';
import {useTranslations} from 'next-intl';
import {usePermissionsForm} from '@settings/_lib/hooks/user-roles/use-permissions-form';
import {PermissionsForm} from '@settings/_lib/components/user-roles/permissions-form';
import {useParams} from 'next/navigation';

const UpdateRolePage = (): ReactNode => {
	const {id} = useParams();
	const t = useTranslations('user_roles_settings');
	const {
		form,
		getPermissionCategories,
		getGroupedPermissions,
		isLoading,
		role
	} = usePermissionsForm({
		id: id as string
	});

	return (
		<>
			<Flex justify="space-between" align="center" mb="md">
				<Text size="lg" fw="bold">
					{t('update_role')}
				</Text>
				<KbBack />
			</Flex>
			<PermissionsForm
				form={form}
				permissions={getPermissionCategories}
				getGroupedPermissions={getGroupedPermissions}
				isLoading={isLoading}
				isUpdate
				id={id as string}
				role={role}
			/>
		</>
	);
};

export default UpdateRolePage;
