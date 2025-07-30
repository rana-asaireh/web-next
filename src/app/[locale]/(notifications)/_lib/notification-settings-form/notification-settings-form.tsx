'use client';

import React, {useEffect} from 'react';
import {getNotificationInputSchema} from '@notifications/_lib/utils/notification-settings-input-schema';
import {FieldValues, FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {Box, Divider, Flex, Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {
	KbInputsRenderer,
	KbBlockquoteMessage,
	KbButton
} from '@bloovo/web-core/ui';
import {useNotificationSettingsForm} from './hook/use-notification-settings-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const NotificationSettingsForm = (): React.ReactNode => {
	const t = useTranslations('notificationSettings');
	const notificationInputSchema = getNotificationInputSchema({t});

	const {
		handleSubmitNotificationSettings,
		loading,
		error,
		dataNotificationSettings
	} = useNotificationSettingsForm();

	const methods = useZodForm({inputSchema: notificationInputSchema});

	const {reset, handleSubmit} = methods;

	useEffect(() => {
		if (dataNotificationSettings) {
			reset(dataNotificationSettings);
		}
	}, [dataNotificationSettings]);

	const onSubmit = async (fieldData: FieldValues): Promise<void> => {
		await handleSubmitNotificationSettings({
			payload: {
				jobRecommendation: !!fieldData?.jobRecommendation,
				jobStatusUpdate: !!fieldData?.jobStatusUpdate,
				profileViewed: !!fieldData?.profileViewed,
				promotionalMail: !!fieldData?.promotionalMail,
				recruitersJobsAndMessages:
					!!fieldData?.recruitersJobsAndMessages
			}
		});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={handleSubmit(onSubmit)}>
				<Stack>
					{notificationInputSchema.map((inputSchema) => (
						<KbInputsRenderer
							key={inputSchema.name}
							inputSchema={inputSchema}
						/>
					))}
					{error?.message && (
						<Box mt="lg">
							<KbBlockquoteMessage>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>
									{error?.message}
								</Text>
							</KbBlockquoteMessage>
						</Box>
					)}
					<Divider />
					<Flex justify="flex-end">
						<KbButton
							schema={{
								label: t('update_changes'),
								fullWidth: false,
								type: 'submit',
								loading,
								disabled: loading
							}}
						/>
					</Flex>
				</Stack>
			</form>
		</FormProvider>
	);
};

export default NotificationSettingsForm;
