'use client';

import React from 'react';
import {Grid, Loader, Text, TextInput} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {Controller} from 'react-hook-form';
import {
	IPermission,
	IPermissionCategory
} from '@settings/_lib/models/permissions.interface';
import {usePermissionsForm} from '../hooks/use-permissions-form';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {PermissionsTabs} from './PermissionsTabs';

interface IPermissionsFormProps {
	form: ReturnType<typeof usePermissionsForm>['form'];
	permissions: IPermissionCategory[] | undefined;
	groupedPermissions:
		| Record<string, Record<string, IPermission[]>>
		| undefined;
	isLoading: boolean;
}

export const PermissionsForm = ({
	form,
	permissions,
	groupedPermissions,
	isLoading
}: IPermissionsFormProps): React.ReactElement => {
	const t = useTranslations('user_roles_settings');

	if (isLoading) {
		return <Loader />;
	}

	return (
		<KbListPrimaryCard>
			<form>
				<Grid>
					<Grid.Col span={{base: 12, md: 6}}>
						{/* <TextInput label={t('role_name')} placeholder={t('role_name_placeholder')} {...form.getInputProps('name')} /> */}
					</Grid.Col>
					<Grid.Col span={{base: 12, md: 6}}>
						<TextInput
							label={t('role_name_ar')}
							placeholder={t('role_name_ar_placeholder')}
							// {...form.getInputProps('name_ar')}
						/>
					</Grid.Col>
				</Grid>

				<Text size="lg" fw={700} mt="lg">
					{t('permissions')}
				</Text>

				{permissions &&
					permissions.length > 0 &&
					groupedPermissions && (
					<Controller
						name="permissions"
						control={form.control}
						render={({field}) => (
							<PermissionsTabs
								field={field}
								permissions={permissions}
								groupedPermissions={groupedPermissions}
							/>
						)}
					/>
				)}
			</form>
		</KbListPrimaryCard>
	);
};
