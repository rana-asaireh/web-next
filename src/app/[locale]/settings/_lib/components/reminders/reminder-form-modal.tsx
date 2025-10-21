'use client';

import React from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {KbInputsRenderer, TranslationDetails} from '@bloovo/web-core/ui';
import {Grid, GridCol, Typography} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {IReminderFormModalProps} from '@settings/_lib/models/reminders.interface';
import {useReminderFormModal} from '@settings/_lib/hooks/reminders/use-reminder-form-modal';
import {renderSchemaGroup} from '@settings/_lib/components/reminders/render-schema-group';
import {SETTINGS_REMINDERS_PERMISSIONS} from '@settings/_lib/permissions/settings.reminders.permissions';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {REMINDERS_ACTIONS_WHEN} from '@settings/_lib/constants/constants';

export const ReminderFormModal = ({
	opened,
	onClose,
	onSubmit,
	initialValues,
	isSubmitting
}: IReminderFormModalProps): React.ReactElement => {
	const locale = useLocale() as LANGUAGES_ABBREVIATION;

	const t = useTranslations('reminders');
	const {
		title,
		submitLabel,
		selectedActionDescription,
		methods,
		limitSchema,
		repeatSchema,
		actionSchema,
		startFromSchema
	} = useReminderFormModal({
		initialValues,
		opened
	});

	return (
		<KbModal
			allowedUserTypes={
				SETTINGS_REMINDERS_PERMISSIONS.canCreateRemindersSettings()
					.allowedUserTypes || []
			}
			modalSchema={{
				closeIcon: true,
				title,
				type: 'submit',
				closeLabel: t('close'),
				disabled: isSubmitting,
				submitLabel
			}}
			onSubmitClick={methods.handleSubmit(onSubmit)}
			isModalFooterDisabled={isSubmitting}
			onCloseModal={onClose}
			setOpened={onClose}
			opened={opened}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(onSubmit)}>
					<Grid gutter="md" p={0}>
						{actionSchema?.map(
							({
								component: Component,
								columnsSpan,
								...schema
							}) => (
								<GridCol key={schema.name} span={columnsSpan}>
									{Component ? (
										<Component schema={schema}></Component>
									) : (
										<KbInputsRenderer
											inputSchema={schema}
										/>
									)}
								</GridCol>
							)
						)}
						{renderSchemaGroup(
							t(
								selectedActionDescription?.when ===
									REMINDERS_ACTIONS_WHEN.BEFORE
									? 'will_start_before'
									: 'will_start_after'
							),
							startFromSchema
						)}
						{renderSchemaGroup(
							t('will_repeat_every'),
							repeatSchema
						)}
						{renderSchemaGroup(t('repeat'), limitSchema)}
						{selectedActionDescription && (
							<GridCol span={12}>
								<Typography
									bg="warning.9"
									p="md"
									mt="md"
									bdrs="md"
									c="warning.5"
									fz="sm"
								>
									{getFieldTranslation({
										locale: locale,
										field: selectedActionDescription,
										translationKey:
											'description' as keyof TranslationDetails
									})}
								</Typography>
							</GridCol>
						)}
					</Grid>
				</form>
			</FormProvider>
		</KbModal>
	);
};
