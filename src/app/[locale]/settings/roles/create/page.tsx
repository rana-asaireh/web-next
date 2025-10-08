'use client';

import React from 'react';
import {Flex, Text} from '@mantine/core';
import {KbBack} from '@/app/[locale]/(core-adapter)/_lib/components/kb-back/kb-back';
import {useTranslations} from 'next-intl';
import {usePermissionsForm} from '@settings/_lib/hooks/user-roles/use-permissions-form';
import {PermissionsForm} from '@settings/_lib/components/user-roles/permissions-form';

const CreateRolePage = (): React.ReactNode => {
	const t = useTranslations('user_roles_settings');
	const {form, getPermissionCategories, getGroupedPermissions, isLoading} =
		usePermissionsForm();

	return (
		<>
			<Flex justify="space-between" align="center" mb="md">
				<Text size="lg" fw="bold">
					{t('create_new_role')}
				</Text>
				<KbBack />
			</Flex>
			<PermissionsForm
				form={form}
				permissions={getPermissionCategories}
				getGroupedPermissions={getGroupedPermissions}
				isLoading={isLoading}
			/>
		</>
	);
};

export default CreateRolePage;
