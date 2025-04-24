'use client';

import React from 'react';
import {Control, Controller, useFormContext} from 'react-hook-form';
import {
	InputSchema,
	ValuesTypes
} from '@core/ui/components/models/input-base.type';
import {handleValidationTrigger} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {
	getInputComponent,
	getReactHookFormErrorMessage
} from '@/core/utils/other/form';
import {Box, InputError} from '@mantine/core';
import {clearInputError} from '@/core/error/error';

const JbInputsRenderer: React.FC<{
	inputSchema: InputSchema;
	validateOnChange?: boolean;
	onSearch?: React.Dispatch<React.SetStateAction<string>>;
	onInputChange?: ({
		inputName,
		schema
	}: {
		inputName: string;
		schema?: InputSchema;
	}) => void;
	onFileUploadStart?: ({key}: {key: string}) => void;
	onFileUploadEnd?: ({key}: {key: string}) => void;
	onClick?: () => void;
	onValueMissingFromOptions?: (newValue: string) => Promise<void>;
	onFileDeleted?: ({fileId}: {fileId: string}) => void;
}> = ({
	inputSchema,
	onInputChange,
	onSearch,
	onFileUploadStart,
	onFileUploadEnd,
	onClick,
	onValueMissingFromOptions,
	onFileDeleted
}) => {
	const {
		control,
		formState: {errors, touchedFields},
		trigger
	} = useFormContext();

	if (!inputSchema.placeholder) {
		inputSchema.placeholder = inputSchema.label;
	}
	const {inputType, name, validations, errorFieldPrefix, ...rest} =
		inputSchema;

	const inputErrorId = errorFieldPrefix
		? `${errorFieldPrefix}.${name}`
		: name;

	const InputComponent = getInputComponent(inputType);

	if (!InputComponent) return null;

	const handleInputChange = <
		T extends string | string[] | number | undefined
	>({
			event,
			name,
			onChange
		}: {
		event: {value: T};
		name: string;
		onChange: React.Dispatch<React.SetStateAction<T>>;
	}) => {
		onChange(event?.value);
		if (onInputChange) {
			onInputChange({inputName: name, schema: inputSchema});
		}

		// To validate if two fields are match
		handleValidationTrigger({name, validations, trigger});
	};

	const shouldTrimValue = (value: unknown): unknown => {
		if (value && typeof value === 'string') return value?.trim();

		return value;
	};

	return (
		<Box h="100%">
			<Controller
				name={name}
				control={control as Control}
				render={({field: {value, disabled, onChange, onBlur}}) => (
					<InputComponent
						schema={{
							...rest,
							name: name,
							disabled: disabled || inputSchema?.disabled,
							error: getReactHookFormErrorMessage({errors, name}),
							isDirty: touchedFields?.[name],
							validations: [...(validations || [])]
						}}
						onChange={(event: {value: ValuesTypes}) => {
							handleInputChange({event, name, onChange});
						}}
						onSearch={onSearch}
						onBlur={() => {
							onChange(shouldTrimValue(value));
							clearInputError({inputErrorId});
							onBlur();
						}}
						value={value}
						onFileUploadStart={onFileUploadStart}
						onFileUploadEnd={onFileUploadEnd}
						onClick={onClick}
						onValueMissingFromOptions={onValueMissingFromOptions}
						onFileDeleted={onFileDeleted}
					/>
				)}
			/>
			<InputError mt="xs" id={inputErrorId}></InputError>
		</Box>
	);
};

export default JbInputsRenderer;
