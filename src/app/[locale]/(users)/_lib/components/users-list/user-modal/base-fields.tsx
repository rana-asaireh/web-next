import {GridCol} from '@mantine/core';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {Fragment, ReactNode} from 'react';

export const BaseFields = ({
	baseSchema,
	hiringManagerSchema,
	isHiringManagerSelected
}: {
	baseSchema: InputSchema[];
	hiringManagerSchema?: InputSchema[];
	isHiringManagerSelected?: boolean;
}): ReactNode => {
	return (
		<>
			{baseSchema.map((schema) => (
				<Fragment key={schema.name}>
					<GridCol span={schema.columnsSpan ?? 12}>
						<KbInputsRenderer inputSchema={schema} />
					</GridCol>
					{/* Render hiring manager fields directly after roles field */}
					{schema.name === 'roles' &&
						isHiringManagerSelected &&
						hiringManagerSchema?.map((hmSchema) => (
							<GridCol
								key={hmSchema.name}
								span={hmSchema.columnsSpan ?? 12}
							>
								<KbInputsRenderer inputSchema={hmSchema} />
							</GridCol>
						))}
				</Fragment>
			))}
		</>
	);
};
