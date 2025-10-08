'use client';

import React, {useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Box, Grid, GridCol, Typography} from '@mantine/core';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	getActionSchema,
	getLimitSchema,
	getRepeatSchema,
	getStartFromSchema
} from '@settings/_lib/utils/reminder-schema';
import {FormProvider} from 'react-hook-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {IReminderFormModalProps} from '@settings/_lib/models/reminders.interface';

export const ReminderFormModal = ({
	opened,
	onClose,
	onSubmit,
	initialValues,
	isSubmitting
}: IReminderFormModalProps): React.ReactElement => {
	const t = useTranslations('reminders');
	const actionSchema = getActionSchema({t});
	const startFromSchema = getStartFromSchema({t});
	const repeatSchema = getRepeatSchema({t});
	const limitSchema = getLimitSchema({t});

	const inputSchema = [
		...actionSchema,
		...startFromSchema,
		...repeatSchema,
		...limitSchema
	];
	const methods = useZodForm({
		inputSchema,
		defaultValues: {
			action: '',
			limit: '',
			enabled: false,
			frequencyValue: '',
			frequencyUnit: '',
			startFromValue: '',
			startFromUnit: ''
		}
	});

	useEffect(() => {
		if (initialValues) {
			const {action, enabled, limit, frequency, start_from} =
				initialValues || {};
			methods.reset({
				...initialValues,
				action: action?._id,
				enabled,
				startFromUnit: start_from?.unit,
				frequencyUnit: frequency?.unit,
				frequencyValue: String(frequency?.value),
				startFromValue: String(start_from?.value),
				limit: String(limit)
			});
			methods.clearErrors();
		} else {
			methods.reset({
				action: '',
				limit: '',
				enabled: false,
				frequencyValue: '',
				frequencyUnit: '',
				startFromValue: '',
				startFromUnit: ''
			});
		}
	}, [initialValues, methods.reset]);
	const title = initialValues ? t('update_reminder') : t('set_reminder');
	const submitLabel = initialValues ? t('save_changes') : t('submit');

	return (
		<KbModal
			key={status}
			allowedUserTypes={
				SETTINGS_OFFERS_PERMISSIONS.canCreateRemindersSettingsPage()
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
					<Grid>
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
						<Box
							w="100%"
							style={{
								borderBottom: '1px solid #e0e0e0'
							}}
							py="md"
							ms="sm"
						>
							<Typography fw={'bold'}>
								{t('will_start_after')}
							</Typography>
						</Box>
						{startFromSchema?.map(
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
						<Box
							w="100%"
							style={{
								borderBottom: '1px solid #e0e0e0'
							}}
							py="md"
							ms="sm"
						>
							<Typography fw={'bold'}>
								{t('will_repeat_every')}
							</Typography>
						</Box>
						{repeatSchema?.map(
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
						<Box
							w="100%"
							style={{
								borderBottom: '1px solid #e0e0e0'
							}}
							pb="md"
							ms="sm"
						>
							<Typography fw={'bold'}>{t('repeat')}</Typography>
						</Box>
						{limitSchema?.map(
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
					</Grid>
				</form>
			</FormProvider>
		</KbModal>
	);
};
