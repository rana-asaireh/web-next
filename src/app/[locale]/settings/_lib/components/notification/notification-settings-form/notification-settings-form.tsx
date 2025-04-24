'use client';

import React, {useEffect} from 'react';
import {getNotificationInputSchema} from '@settings/_lib/utils/notification-settings-input-schema';
import {FieldValues, FormProvider, useForm} from 'react-hook-form';
import {createZodSchema} from '@core/utils/validations/schema-validations/form-schema.validation';
import {zodResolver} from '@hookform/resolvers/zod';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {useTranslations} from 'next-intl';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {Box, Divider, Flex, Stack, Text} from '@mantine/core';
import {useNotificationSettingsForm} from '@settings/_lib/components/notification/notification-settings-form/hook/use-notification-settings-form';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import JbBlockquoteMessage from '@core/ui/components/jb-blockquote-message/jb-blockquote-message';

const NotificationSettingsForm = (): React.ReactNode => {
	const t = useTranslations('notificationSettings');
	const notificationInputSchema = getNotificationInputSchema({t});

	const {
		handleSubmitNotificationSettings,
		loading,
		error,
		dataNotificationSettings
	} = useNotificationSettingsForm();

	const methods = useForm({
		resolver: zodResolver(
			createZodSchema({inputSchema: notificationInputSchema})
		)
	});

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
						<JbInputsRenderer
							key={inputSchema.name}
							inputSchema={inputSchema}
						/>
					))}
					{error?.message && (
						<Box mt="lg">
							<JbBlockquoteMessage>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>
									{error?.message}
								</Text>
							</JbBlockquoteMessage>
						</Box>
					)}
					<Divider />
					<Flex justify="flex-end">
						<JbButton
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
