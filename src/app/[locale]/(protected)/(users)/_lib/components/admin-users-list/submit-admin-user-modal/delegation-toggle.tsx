import {Grid} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {ReactNode} from 'react';
import {IDelegationToggleProps} from '@users/_lib/models/admin-users-list.interface';

export const DelegationToggle = ({delegationSchema}: IDelegationToggleProps): ReactNode => {
	return (
		<Grid.Col span={12}>
			<KbInputsRenderer inputSchema={delegationSchema} />
		</Grid.Col>
	);
};
