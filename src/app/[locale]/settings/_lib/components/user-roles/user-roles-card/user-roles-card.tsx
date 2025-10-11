'use client';

import {Box, Card, Center} from '@mantine/core';
import {ReactNode} from 'react';
import {IUserRolesCardProps} from '@settings/_lib/models/user-roles.interface';
import RoleIcon from '@settings/_lib/components/user-roles/user-roles-card/role-icon';
import UserRolesCardActions from './user-roles-card-actions';
import UserRolesCardTitle from './user-roles-card-title';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {useUserRolesCard} from '@settings/_lib/hooks/user-roles/use-user-roles-card';

const UserRolesCard = ({
	role,
	onClickEdit,
	isPending
}: IUserRolesCardProps): ReactNode => {
	const {localizedName, headerBg} = useUserRolesCard(role);

	return (
		<KbListPrimaryCard>
			<Box h="250">
				<Card.Section
					bg={headerBg}
					h="142"
					mb={role.fixed ? '24' : '-16'}
				>
					<Center h="100%" w="100%">
						<RoleIcon icon={role.icon} bg="primary.1" />
					</Center>
				</Card.Section>
				<Box>
					<UserRolesCardTitle name={localizedName} />
					<UserRolesCardActions
						role={role}
						fixed={role.fixed}
						deleted={role.deleted}
						onClickEdit={onClickEdit}
						isPending={isPending}
					/>
				</Box>
			</Box>
		</KbListPrimaryCard>
	);
};

export default UserRolesCard;
