'use client';

import React, {ReactNode, use} from 'react';
import {Flex, Text} from '@mantine/core';
import {KbBack} from '@/app/[locale]/(core-adapter)/_lib/components/kb-back/kb-back';
import {useTranslations} from 'next-intl';
import {usePermissionsForm} from '@settings/_lib/hooks/user-roles/use-permissions-form';
import {PermissionsForm} from '@settings/_lib/components/user-roles/permissions-form';

const UpdateRolePage = (props: {
	params: Promise<{[key: string]: string}>;
}): ReactNode => {
	const params = use(props.params);
	const {id} = params;
	const t = useTranslations('user_roles_settings');
	const {form, permissions, groupedPermissions, isLoading, role} =
		usePermissionsForm({
			id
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
				permissions={permissions}
				groupedPermissions={groupedPermissions}
				isLoading={isLoading}
				isUpdate
				id={id}
				role={role}
			/>
		</>
	);
};

export default UpdateRolePage;
