import React, {ReactNode, useEffect} from 'react';
import {
	getInputTypeDropdownSchema,
	getOptionsFromInputBuilderSchema
} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IInputBuilderSchema} from '@settings/_lib/models/input-builder/input-builder.interface';
import {useFormContext, useWatch} from 'react-hook-form';

const InputBuilderInputTypeDropdown = ({
	inputBuilderSchema,
	fieldNamePrefix
}: {
	inputBuilderSchema: IInputBuilderSchema;
	fieldNamePrefix?: string;
}): ReactNode => {
	const t = useTranslations('input_builder');
	const {clearErrors} = useFormContext();
	const inputTypesOptions = getOptionsFromInputBuilderSchema({
		inputBuilderSchema,
		t
	});
	const inputSchema = getInputTypeDropdownSchema({
		t,
		defaultOptions: [...inputTypesOptions],
		fieldNamePrefix
	});
	const inputType = useWatch({name: inputSchema.name});

	useEffect(() => {
		clearErrors(fieldNamePrefix);
	}, [inputType]);

	return <KbInputsRenderer inputSchema={inputSchema} />;
};

export default InputBuilderInputTypeDropdown;
