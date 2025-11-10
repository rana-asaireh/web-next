import {GridCol} from '@mantine/core';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {ReactNode} from 'react';

export function ConvertInternalCandidate({
	isInternalCandidate,
	convertToAdminSchema
}: {
	isInternalCandidate: boolean;
	convertToAdminSchema: InputSchema;
}): ReactNode {
	if (!isInternalCandidate) return null;

	return (
		<GridCol span={convertToAdminSchema.columnsSpan ?? 12}>
			<KbInputsRenderer inputSchema={convertToAdminSchema} />
		</GridCol>
	);
}
