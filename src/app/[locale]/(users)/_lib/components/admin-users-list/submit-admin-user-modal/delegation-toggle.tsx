import {Grid} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {ReactNode} from 'react';
import {useUserModal} from '@users/_lib/hooks/users-list/use-user-modal';

export const DelegationToggle = ({
	isGrantedUsersListType
}: {
	isGrantedUsersListType?: boolean;
}): ReactNode => {
	const {delegationSchema} = useUserModal({});
	if (isGrantedUsersListType) return null;

	return (
		<Grid.Col span={12}>
			<KbInputsRenderer inputSchema={delegationSchema} />
		</Grid.Col>
	);
};
