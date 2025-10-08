'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Box, Grid, GridCol, ScrollArea} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {IReminderFormModalProps} from '@settings/_lib/models/reminders.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useReminderFormModal} from '@settings/_lib/hooks/use-reminder-form-modal';
import {renderSchemaGroup} from '@settings/_lib/components/reminders/render-schema-group';

export const ReminderFormModal = ({
	opened,
	onClose,
	onSubmit,
	initialValues,
	isSubmitting,
	getActionsList,
	selectedAction
}: IReminderFormModalProps): React.ReactElement => {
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
		getActionsList,
		selectedAction
	});

	return (
		<KbModal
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
				<form
					onSubmit={methods.handleSubmit(onSubmit)}
					style={{
						overflow: 'hidden',
						maxHeight: '500px',
						height: '500px'
					}}
				>
					<ScrollArea
						dir="vertical"
						style={{height: '100%'}}
						m={0}
						p={0}
						w={'100%'}
					>
						<Grid p={10} m={0}>
							{actionSchema?.map(
								({
									component: Component,
									columnsSpan,
									...schema
								}) => (
									<GridCol
										key={schema.name}
										span={columnsSpan}
									>
										{Component ? (
											<Component
												schema={schema}
											></Component>
										) : (
											<KbInputsRenderer
												inputSchema={schema}
											/>
										)}
									</GridCol>
								)
							)}
							{renderSchemaGroup(
								t('will_start_after'),
								startFromSchema
							)}
							{renderSchemaGroup(
								t('will_repeat_every'),
								repeatSchema
							)}
							{renderSchemaGroup(t('repeat'), limitSchema)}
							{selectedActionDescription && (
								<Box
									bg="warning.0"
									p="md"
									mt="md"
									me={'md'}
									bdrs="xl"
									c={LAYOUT_COLORS.WARNING_COLOR}
									fz="sm"
								>
									{selectedActionDescription}
								</Box>
							)}
						</Grid>
					</ScrollArea>
				</form>
			</FormProvider>
		</KbModal>
	);
};
