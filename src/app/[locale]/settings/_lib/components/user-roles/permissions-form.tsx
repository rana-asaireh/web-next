'use client';

import React from 'react';
import {Flex, Grid, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {Controller, FormProvider} from 'react-hook-form';
import {IPermissionsFormProps} from '@settings/_lib/models/permissions.interface';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {PermissionsTabs} from './permissions-tabs';
import {PermissionsFormSkeleton} from './permissions-form-skeleton';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getPermissionsFormSchema} from '../../utils/permissions-form-schema';
import KbSubmitFormButton from '@/app/[locale]/(core-adapter)/_lib/components/kb-submit-form-button/kb-submit-form-button';

export const PermissionsForm = ({
	form,
	permissions,
	getGroupedPermissions,
	isLoading,
	isUpdate,
	isSubmitDisabled,
	handleSubmit,
	isViewMode = false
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
						<Grid.Col span={inputSchema.columnsSpan}>
							<KbInputsRenderer
								inputSchema={{
									...inputSchema,
									disabled: isViewMode
								}}
							/>
						</Grid.Col>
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
									disabled={isViewMode}
								/>
							)}
						/>
					)}
					{!isViewMode && (
						<Flex justify="flex-end">
							<KbSubmitFormButton
								buttonSchema={{
									type: 'submit',
									disabled:
										isSubmitDisabled ||
										form.formState.isSubmitting,
									loading: form.formState.isSubmitting,
									label: t(
										isUpdate
											? 'update_button'
											: 'create_button'
									)
								}}
							/>
						</Flex>
					)}
				</KbListPrimaryCard>
			</form>
		</FormProvider>
	);
};
