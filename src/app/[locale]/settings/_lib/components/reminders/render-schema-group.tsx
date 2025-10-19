import {Divider, GridCol, Typography} from '@mantine/core';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import React from 'react';

export const renderSchemaGroup = (
	label: string,
	schemaArray: InputSchema[]
): React.ReactNode => (
	<>
		<GridCol>
			<Typography fw={500} mb="md">
				{label}
			</Typography>
			<Divider m={0} />
		</GridCol>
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
