import {Box, GridCol, Typography} from '@mantine/core';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import React from 'react';

export const renderSchemaGroup = (
	label: string,
	schemaArray: InputSchema[]
): React.ReactNode => (
	<>
		<Box
			w="100%"
			style={{borderBottom: '1px solid #e0e0e0'}}
			py="md"
			ms="sm"
		>
			<Typography fw="bold">{label}</Typography>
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
