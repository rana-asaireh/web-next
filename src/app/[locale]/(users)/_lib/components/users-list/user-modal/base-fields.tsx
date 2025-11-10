import {GridCol} from '@mantine/core';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {ReactNode} from 'react';

export function BaseFields({
	baseSchema
}: {
	baseSchema: InputSchema[];
}): ReactNode {
	return (
		<>
			{baseSchema.map((schema) => (
				<GridCol key={schema.name} span={schema.columnsSpan ?? 12}>
					<KbInputsRenderer inputSchema={schema} />
				</GridCol>
			))}
		</>
	);
}
