'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getScreenVisibilityInputSchema} from '@system-admin/_lib/utils/screen-visibility.schema';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {Box, Stack, Text} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {FieldValues, FormProvider} from 'react-hook-form';

const ScreenVisibilityForm: React.FC = () => {
	const t = useTranslations('screen_visibility');
	const allSchemas = getScreenVisibilityInputSchema({t});
	const form = useZodForm({
		inputSchema: allSchemas
	});

	const {handleSubmit} = form;

	const onSubmit = (data: FieldValues) => {
		alert(`Screen Visibility Data: ${JSON.stringify(data)}`);
	};

	return (
		<Stack>
			<Text size="lg" fw={500}>
				{t('title')}
			</Text>
			<KbListPrimaryCard>
				<FormProvider {...form}>
					<form onSubmit={handleSubmit(onSubmit)}>
						<Stack gap="sm" mb="xl">
							{allSchemas.map((schema) => {
								const Component = schema?.component;
								if (Component) return <Component key={schema.name} schema={schema} />;

								return <KbInputsRenderer key={schema.name} inputSchema={schema} />;
							})}
							<Box mt="lg">
								<KbButton
									schema={{
										type: 'submit',
										label: t('submit'),
										fullWidth: false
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
