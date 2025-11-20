import React from 'react';
import {Flex, Grid, GridCol, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {Controller, FormProvider} from 'react-hook-form';
import {IPermissionsFormProps} from '@settings/_lib/models/permissions.interface';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {PermissionsTabs} from './permissions-tabs';
import {PermissionsFormSkeleton} from './permissions-form-skeleton';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getPermissionsFormSchema} from '@settings/_lib/utils/permissions-form-schema';

export const PermissionsForm = ({
	form,
	permissions,
	getGroupedPermissions,
	isLoading,
	isUpdate,
	id: _id,
	role: _role,
	isSubmitDisabled,
	handleSubmit
}: IPermissionsFormProps): React.ReactElement => {
	const t = useTranslations('user_roles_settings');
	if (isLoading) {
		return <PermissionsFormSkeleton />;
	}
	const inputSchema = getPermissionsFormSchema({t});

	return (
		<FormProvider {...form}>
			<form onSubmit={handleSubmit}>
				<KbListPrimaryCard>
					<Grid>
						<GridCol span={inputSchema.columnsSpan}>
							<KbInputsRenderer inputSchema={inputSchema} />
						</GridCol>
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
								disabled:
									isSubmitDisabled ||
									form.formState.isSubmitting,
								loading: form.formState.isSubmitting,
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
