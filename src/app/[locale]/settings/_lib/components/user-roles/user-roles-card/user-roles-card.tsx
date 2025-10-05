'use client';

import {Box, Card, Center} from '@mantine/core';
import {ReactNode} from 'react';
import {IUserRolesCardProps} from '@settings/_lib/models/user-roles.interface';
import RoleIcon from '@settings/_lib/components/user-roles/user-roles-card/role-icon';
import UserRolesCardActions from './user-roles-card-actions';
import UserRolesCardTitle from './user-roles-card-title';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {useUserRolesCard} from '@settings/_lib/hooks/user-roles/use-user-roles-card';

const UserRolesCard = ({role, onClickEdit}: IUserRolesCardProps): ReactNode => {
	const {localizedName, headerBg, iconBg} = useUserRolesCard(role);

	return (
		<KbListPrimaryCard schema={{h: '250', radius: 'lg'}}>
			<Card.Section bg={headerBg} h="142" mb={role.fixed ? '24' : '-16'}>
				<Center h="100%" w="100%">
					<RoleIcon icon={role.icon} bg={iconBg} />
				</Center>
			</Card.Section>
			<Box>
				<UserRolesCardTitle name={localizedName} />
				<UserRolesCardActions
					role={role}
					fixed={role.fixed}
					deleted={role.deleted}
					onClickEdit={onClickEdit}
				/>
			</Box>
		</KbListPrimaryCard>
	);
};

export default UserRolesCard;
