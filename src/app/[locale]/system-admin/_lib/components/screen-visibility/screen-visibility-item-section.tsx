'use client';

import React, {ReactNode} from 'react';
import {useFormContext} from 'react-hook-form';
import {Box, Divider, Flex, SimpleGrid} from '@mantine/core';
import {InputSchema, KbInputsRenderer, ValuesTypes} from '@bloovo/web-core/ui';

const ScreenVisibilityItemSection = ({schema}: {schema: InputSchema}): ReactNode => {
	const {reset, setValue, getValues} = useFormContext();
	const children = schema.children || [];
	const childNames = children.map((child) => child.name);
	const childDefaults = Object.fromEntries(childNames.map((name) => [name, false]));
	const hasChildren = children.length > 0;
	const onInputChange = ({inputValue}: {inputValue?: ValuesTypes}) => {
		if (!inputValue && hasChildren) {
			reset({...getValues(), ...childDefaults});
		}
	};

	return (
		<Box>
			<Flex bg="primary.1" p="md" bdrs="md" {...(hasChildren ? {mb: 'md'} : {})} h="49.5" align="center">
				<KbInputsRenderer
					inputSchema={{
						...schema,
						label: schema.label
					}}
					onInputChange={onInputChange}
				/>
			</Flex>

			{/* Children grid */}
			{hasChildren && (
				<Box px="md">
					<SimpleGrid cols={{base: 1, sm: 2, md: 4}} spacing="sm" verticalSpacing="sm">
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
					</SimpleGrid>
				</Box>
			)}

			<Divider my="md" color="misc.2" />
		</Box>
	);
};

export default ScreenVisibilityItemSection;
