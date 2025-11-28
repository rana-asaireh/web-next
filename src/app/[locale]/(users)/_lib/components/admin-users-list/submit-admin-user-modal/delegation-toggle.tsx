// delegation-toggle.tsx (refactored)
import {Grid} from '@mantine/core';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {ReactNode} from 'react';

interface DelegationToggleProps {
	delegationSchema: InputSchema;
}

export const DelegationToggle = ({
	delegationSchema
}: DelegationToggleProps): ReactNode => {
	return (
		<Grid.Col span={12}>
			<KbInputsRenderer inputSchema={delegationSchema} />
		</Grid.Col>
	);
};
