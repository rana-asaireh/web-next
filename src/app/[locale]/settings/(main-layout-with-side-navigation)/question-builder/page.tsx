'use client';

import {ReactNode} from 'react';
import {Box, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {KbButton} from '@bloovo/web-core/ui';
import InputBuilderForm from '@settings/_lib/components/input-builder/input-builder-form';
import {getInputBuilderSchemaFormQuestionBuilder} from '@settings/_lib/utils/question-builder-schema';
import {getInputBuilderSchemasThatNeedValidations} from '@settings/_lib/utils/input-builder-schema';

const InputBuilderPage = (): ReactNode => {
	const t = useTranslations('input_builder');

	const inputBuilderSchema = getInputBuilderSchemaFormQuestionBuilder({t});
	const methods = useZodForm({
		inputSchema: getInputBuilderSchemasThatNeedValidations({t}),
		shouldUnregister: true,
		defaultValues: {
			options: [{option: '', with_comment: false}]
		}
	});

	return (
		<FormProvider {...methods}>
			<form
				onSubmit={methods.handleSubmit((data) => {
					alert(`Submit ${JSON.stringify(data)}`);
				})}
			>
				<Box maw={500}>
					<Stack gap="md">
						<InputBuilderForm
							inputBuilderSchema={inputBuilderSchema}
						/>
						<KbButton
							schema={{
								label: t('submit'),
								type: 'submit'
							}}
						/>
					</Stack>
				</Box>
			</form>
		</FormProvider>
	);
};
export default InputBuilderPage;
