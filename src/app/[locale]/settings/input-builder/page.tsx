'use client';

//TODO: this is demo page for input builder, remove it later
import {ReactNode} from 'react';
import {Box, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {KbButton} from '@bloovo/web-core/ui';
import InputBuilderForm from '../_lib/components/input-builder/input-builder-form';
import {
	getInputBuilderdDropDownOptionsForQuestionBuilder,
	getInputBuilderSchemaFormQuestionBuilder,
	getInputBuilderSchemasThatNeedValidations
} from '../_lib/utils/input-builder/input-builder.utils';

const InputBuilderPage = (): ReactNode => {
	const t = useTranslations('input_builder');

	const inputBuilderSchema = getInputBuilderSchemaFormQuestionBuilder({t});

	const inputTypesOptions = getInputBuilderdDropDownOptionsForQuestionBuilder(
		{t}
	);

	const methods = useZodForm({
		inputSchema: getInputBuilderSchemasThatNeedValidations({t}),
		shouldUnregister: true,
		defaultValues: {
			choicesList: [{label: '', withComment: false}]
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
							inputTypesOptions={inputTypesOptions}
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
