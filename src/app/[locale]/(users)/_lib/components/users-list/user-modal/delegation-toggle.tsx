import {GridCol} from '@mantine/core';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {ReactNode} from 'react';

export function DelegationToggle({
	isGrantedUsersListType,
	delegationSchema
}: {
	isGrantedUsersListType?: boolean;
	delegationSchema: InputSchema;
}): ReactNode {
	if (isGrantedUsersListType) return null;

	return (
		<GridCol span={12}>
			<KbInputsRenderer inputSchema={delegationSchema} />
		</GridCol>
	);
}
