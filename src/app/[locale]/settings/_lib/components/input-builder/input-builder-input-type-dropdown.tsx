import React, {ReactNode} from 'react';
import {
	getInputTypeDropdownSchema,
	getOptionsFromInputBuilderSchema
} from '@settings/_lib/utils/input-builder-schema';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IInputBuilderSchema} from '@settings/_lib/models/input-builder/input-builder.interface';

const InputBuilderInputTypeDropdown = ({
	inputBuilderSchema
}: {
	inputBuilderSchema: IInputBuilderSchema;
}): ReactNode => {
	const t = useTranslations('input_builder');
	const inputTypesOptions = getOptionsFromInputBuilderSchema({
		inputBuilderSchema,
		t
	});
	const inputSchema = getInputTypeDropdownSchema({
		t,
		defaultOptions: [...inputTypesOptions]
	});

	return <KbInputsRenderer inputSchema={inputSchema} />;
};

export default InputBuilderInputTypeDropdown;
