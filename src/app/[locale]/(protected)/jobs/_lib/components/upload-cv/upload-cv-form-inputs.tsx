import React, {ReactNode} from 'react';
import {Grid, GridCol} from '@mantine/core';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';

const UploadCvFormInputs = ({
	inputSchema,
	onFileUploadStart,
	onFileUploadEnd
}: {
	inputSchema: InputSchema[];
	onFileUploadStart: ({key}: {key: string}) => void;
	onFileUploadEnd: ({key}: {key: string}) => void;
}): ReactNode => {
	return (
		<Grid align="stretch" mb={{base: 'lg', lg: 'xs'}}>
			{inputSchema?.map((schema) => {
				return (
					<GridCol span={schema.columnsSpan} key={schema.name}>
						<KbInputsRenderer
							key={schema.name}
							inputSchema={schema}
							onFileUploadStart={onFileUploadStart}
							onFileUploadEnd={onFileUploadEnd}
						></KbInputsRenderer>
					</GridCol>
				);
			})}
		</Grid>
	);
};

export default UploadCvFormInputs;
