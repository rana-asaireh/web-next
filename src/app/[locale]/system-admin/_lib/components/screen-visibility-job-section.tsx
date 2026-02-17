'use client';

import React, {ReactNode} from 'react';
import {useFormContext} from 'react-hook-form';
import {Stack} from '@mantine/core';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {SCREEN_VISIBILITY_JOBS_SCREENS} from '../constants/screen-visibility';

const ScreenVisibilityJobSection = ({schema}: {schema: InputSchema}): ReactNode => {
	const {reset, setValue, getValues} = useFormContext();
	const children = schema.children || [];
	const childNames = Object.values(SCREEN_VISIBILITY_JOBS_SCREENS);
	const childDefaults = Object.fromEntries(childNames.map((name) => [name, false]));

	return (
		<Stack gap="sm">
			<KbInputsRenderer
				inputSchema={schema}
				onInputChange={({inputValue}) => {
					// if job is turned off we need to turn off all its children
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
							// if job is turned off and some of its children is turned on
							// we need to turn on the job switch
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

export default ScreenVisibilityJobSection;
