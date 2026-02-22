'use client';

import React, {ReactNode} from 'react';
import {useFormContext} from 'react-hook-form';
import {Stack} from '@mantine/core';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';

const ScreenVisibilitySubItemsSection = ({schema}: {schema: InputSchema}): ReactNode => {
	const {reset, setValue, getValues} = useFormContext();
	const children = schema.children || [];
	const childNames = children.map((child) => child.name);
	const childDefaults = Object.fromEntries(childNames.map((name) => [name, false]));

	return (
		<Stack gap="sm">
			<KbInputsRenderer
				inputSchema={schema}
				onInputChange={({inputValue}) => {
					if (!inputValue) {
						reset({...getValues(), ...childDefaults});
					}
				}}
			/>
			<Stack gap="sm" px="md">
				{children.map((child) => (
					<KbInputsRenderer
						key={child.name}
						inputSchema={child}
						onInputChange={({inputValue}) => {
							if (inputValue && !getValues(schema.name)) {
								setValue(schema.name, true);
							}
						}}
					/>
				))}
			</Stack>
		</Stack>
	);
};

export default ScreenVisibilitySubItemsSection;
