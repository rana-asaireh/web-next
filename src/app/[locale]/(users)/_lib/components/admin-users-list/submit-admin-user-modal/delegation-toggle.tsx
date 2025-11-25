import {Grid} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {ReactNode} from 'react';
import {useUserModal} from '@users/_lib/hooks/users-list/use-user-modal';

export const DelegationToggle = (): ReactNode => {
	const {delegationSchema} = useUserModal({});

	return (
		<Grid.Col span={12}>
			<KbInputsRenderer inputSchema={delegationSchema} />
		</Grid.Col>
	);
};
