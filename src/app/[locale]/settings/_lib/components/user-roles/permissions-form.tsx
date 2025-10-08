'use client';

import React from 'react';
import {Flex, Grid, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {Controller, FormProvider} from 'react-hook-form';
import {IPermissionsFormProps} from '@settings/_lib/models/permissions.interface';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {PermissionsTabs} from './permissions-tabs';
import {PermissionsFormSkeleton} from './permissions-form-skeleton';
import {useRolePermissionsForm} from '../../hooks/user-roles/use-role-permissions-form';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

export const PermissionsForm = ({
	form,
	permissions,
	getGroupedPermissions,
	isLoading,
	isUpdate,
	id,
	role
}: IPermissionsFormProps): React.ReactElement => {
	const t = useTranslations('user_roles_settings');
	const {isSubmitDisabled, handleSubmit, inputSchema} =
		useRolePermissionsForm({
			form,
			isUpdate,
			id,
			permissions,
			getGroupedPermissions,
			isLoading,
			role
		});
	if (isLoading) {
		return <PermissionsFormSkeleton />;
	}

	return (
		<FormProvider {...form}>
			<form onSubmit={handleSubmit}>
				<KbListPrimaryCard>
					<Grid>
						{inputSchema.map((schema) => (
							<Grid.Col
								key={schema.name}
								span={schema.columnsSpan}
							>
								<KbInputsRenderer inputSchema={schema} />
							</Grid.Col>
						))}
					</Grid>

					<Text size="md" fw={600} my="lg" c={LAYOUT_COLORS.HEADING}>
						{t('tabs')}
					</Text>

					{permissions &&
						permissions.length > 0 &&
						getGroupedPermissions && (
						<Controller
							name="permissions"
							control={form.control}
							render={({field}) => (
								<PermissionsTabs
									field={field}
									permissions={permissions}
									getGroupedPermissions={
										getGroupedPermissions
									}
								/>
							)}
						/>
					)}
					<Flex justify="flex-end">
						<KbButton
							schema={{
								type: 'submit',
								disabled: isSubmitDisabled,
								label: t(
									isUpdate ? 'update_button' : 'create_button'
								),
								fullWidth: false
							}}
						/>
					</Flex>
				</KbListPrimaryCard>
			</form>
		</FormProvider>
	);
};
