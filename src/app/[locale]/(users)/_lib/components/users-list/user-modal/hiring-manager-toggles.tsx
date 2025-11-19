import {GridCol} from '@mantine/core';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {ReactNode} from 'react';

export const HiringManagerToggles = ({
	isHiringManagerSelected,
	hiringManagerSchema
}: {
	isHiringManagerSelected: boolean;
	hiringManagerSchema: InputSchema[];
}): ReactNode => {
	if (!isHiringManagerSelected) return null;

	return (
		<>
			{hiringManagerSchema.map((schema) => (
				<GridCol key={schema.name} span={schema.columnsSpan ?? 12}>
					<KbInputsRenderer inputSchema={schema} />
				</GridCol>
			))}
		</>
	);
};
