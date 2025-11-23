import React, {memo, ReactNode} from 'react';
import {useFieldArray, useFormContext} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {Box, InputError, Stack, Title} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {IAssessmentBuilderBaseComponentProps} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';
import {getPrefixedFieldName} from '@settings/_lib/utils/input-builder/input-builder.utils';
import AssessmentBuilderSingleChoiceList from './assessment-builder-single-choice-list';
import {getReactHookFormErrorMessage} from '@bloovo/web-core/utils';

const AssessmentBuilderSingleChoiceForm = ({
	fieldNamePrefix
}: IAssessmentBuilderBaseComponentProps): ReactNode => {
	const t = useTranslations('input_builder');
	const {
		control,
		formState: {errors}
	} = useFormContext();
	const prefixedArrayFieldName = getPrefixedFieldName(
		'options',
		fieldNamePrefix
	);
	const {fields, append, remove} = useFieldArray({
		control,
		name: prefixedArrayFieldName
	});

	const errorMessage = getReactHookFormErrorMessage({
		errors,
		name: prefixedArrayFieldName
	});

	return (
		<Stack>
			{!!fields.length && (
				<>
					<Title c="black" order={6}>
						{t('choices_list')}
					</Title>
					<AssessmentBuilderSingleChoiceList
						fields={fields}
						prefixedFieldName={prefixedArrayFieldName}
						remove={remove}
					/>
				</>
			)}
			<Box {...(!!fields.length && {mt: 'lg'})}>
				<KbButton
					onClick={() => append({option: '', with_checkbox: false})}
					schema={{
						label: t('insert_choice'),
						fullWidth: false,
						variant: 'outline'
					}}
				/>
			</Box>
			<InputError id={prefixedArrayFieldName}>{errorMessage}</InputError>
		</Stack>
	);
};

export default memo(AssessmentBuilderSingleChoiceForm);
