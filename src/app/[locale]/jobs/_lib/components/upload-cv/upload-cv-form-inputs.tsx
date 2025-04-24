import React, {ReactNode} from 'react';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {Grid, GridCol} from '@mantine/core';
import {InputSchema} from '@/core/ui/components/models/input-base.type';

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
						<JbInputsRenderer
							key={schema.name}
							inputSchema={schema}
							onFileUploadStart={onFileUploadStart}
							onFileUploadEnd={onFileUploadEnd}
						></JbInputsRenderer>
					</GridCol>
				);
			})}
		</Grid>
	);
};

export default UploadCvFormInputs;
