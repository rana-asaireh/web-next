import React, {ReactNode, useEffect} from 'react';
import {
	getInputTypeDropdownSchema,
	getOptionsFromInputBuilderSchema
} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {useTranslations} from 'next-intl';
import {useFormContext, useWatch} from 'react-hook-form';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IInputBuilderSchema} from '@settings/_lib/models/input-builder/input-builder.interface';
import {getPrefixedFieldName} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {useDebouncedCallback} from '@mantine/hooks';
import {DEBOUNCE_TIME_VALUE} from '@bloovo/web-core/constants';

const InputBuilderInputTypeDropdown = ({
	inputBuilderSchema,
	fieldNamePrefix
}: {
	inputBuilderSchema: IInputBuilderSchema;
	fieldNamePrefix?: string;
}): ReactNode => {
	const t = useTranslations('input_builder');
	const {setValue, getValues, control} = useFormContext();
	const typeInputName = getPrefixedFieldName('type', fieldNamePrefix);
	const keyInputName = getPrefixedFieldName('key', fieldNamePrefix);
	const labelInputName = getPrefixedFieldName('label', fieldNamePrefix);

	// Use getPrefixedFieldName for field names
	const label = useWatch({
		control,
		name: labelInputName,
		compute: (value) => value?.trim().toLowerCase().replace(/\s+/g, '_')
	});

	// in input builder, key is generated based on label and type
	// theres no direct user input for key field
	// so we set it here whenever label or type changes
	// we dont need to watch type here because changing type will re-render this component anyway
	const setKeyValue = useDebouncedCallback(() => {
		const type = getValues(typeInputName);
		const key = `_${label}_${type}`;
		setValue(keyInputName, key);
	}, DEBOUNCE_TIME_VALUE);

	useEffect(() => {
		if (label) setKeyValue();
	}, [label]);

	const inputTypesOptions = getOptionsFromInputBuilderSchema({
		inputBuilderSchema,
		t
	});
	const inputSchema = getInputTypeDropdownSchema({
		t,
		defaultOptions: [...inputTypesOptions],
		fieldNamePrefix
	});

	return <KbInputsRenderer inputSchema={inputSchema} />;
};

export default InputBuilderInputTypeDropdown;
