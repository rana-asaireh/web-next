import {Box, Divider, GridCol, Typography} from '@mantine/core';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import React from 'react';

export const renderSchemaGroup = (
	label: string,
	schemaArray: InputSchema[]
): React.ReactNode => (
	<>
		<Box w="100%" py="sm" ms="sm">
			<Typography fw={500} mb={'md'}>
				{label}
			</Typography>
			<Divider />
		</Box>
		{schemaArray.map(({component: Component, columnsSpan, ...schema}) => (
			<GridCol key={schema.name} span={columnsSpan}>
				{Component ? (
					<Component schema={schema} />
				) : (
					<KbInputsRenderer inputSchema={schema} />
				)}
			</GridCol>
		))}
	</>
);
