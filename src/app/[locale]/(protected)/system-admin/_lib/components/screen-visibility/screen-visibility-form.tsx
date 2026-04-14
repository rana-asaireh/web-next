'use client';

import React, {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {InputSchema, KbButton} from '@bloovo/web-core/ui';
import {Box, Flex, Stack, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useScreenVisibilityForm} from '@system-admin/_lib/hooks/screen-visibility/use-screen-visibility-form';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import ScreenVisibilityItemSection from './screen-visibility-item-section';

const ScreenVisibilityForm = ({
	inputSchema,
	defaultScreenVisibilityValues
}: {
	inputSchema: InputSchema[];
	defaultScreenVisibilityValues?: Record<string, boolean>;
}): ReactNode => {
	const t = useTranslations('screen_visibility');
	const form = useZodForm({
		inputSchema,
		defaultValues: defaultScreenVisibilityValues
	});
	const {onSubmit} = useScreenVisibilityForm();

	const {
		handleSubmit,
		formState: {isSubmitting}
	} = form;

	return (
		<Stack>
			<Text size="lg" fw={500}>
				{t('screen_visibility')}
			</Text>
			<FormProvider {...form}>
				<form onSubmit={handleSubmit(onSubmit, handleFormErrors)}>
					<KbListPrimaryCard>
						<Box mb="xl">
							{inputSchema.map((schema) => (
								<ScreenVisibilityItemSection key={schema.name} schema={schema} />
							))}
							<Flex justify="flex-end">
								<KbFormButtonWrapper>
									<KbButton
										schema={{
											type: 'submit',
											label: t('submit'),
											loading: isSubmitting
										}}
									/>
								</KbFormButtonWrapper>
							</Flex>
						</Box>
					</KbListPrimaryCard>
				</form>
			</FormProvider>
		</Stack>
	);
};

export default ScreenVisibilityForm;
