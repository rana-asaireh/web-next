'use client';

import React, {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {InputSchema, KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {Box, Stack, Text} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useScreenVisibilityForm} from '@system-admin/_lib/hooks/screen-visibility/use-screen-visibility-form';

const ScreenVisibilityForm = ({
	inputSchema,
	defaultValues
}: {
	inputSchema: InputSchema[];
	defaultValues: Record<string, boolean>;
}): ReactNode => {
	const t = useTranslations('screen_visibility');
	const form = useZodForm({
		inputSchema,
		defaultValues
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
			<KbListPrimaryCard>
				<FormProvider {...form}>
					<form onSubmit={handleSubmit(onSubmit, handleFormErrors)}>
						<Stack gap="sm" mb="xl">
							{inputSchema.map((schema) => {
								const Component = schema?.component;
								if (Component) return <Component key={schema.name} schema={schema} />;

								return <KbInputsRenderer key={schema.name} inputSchema={schema} />;
							})}
							<Box mt="lg">
								<KbButton
									schema={{
										type: 'submit',
										label: t('submit'),
										fullWidth: false,
										loading: isSubmitting
									}}
								/>
							</Box>
						</Stack>
					</form>
				</FormProvider>
			</KbListPrimaryCard>
		</Stack>
	);
};

export default ScreenVisibilityForm;
