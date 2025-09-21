'use client';

import {Box, CardSection, Center} from '@mantine/core';
import {ReactNode} from 'react';
import {IUserRolesCardProps} from '@settings/_lib/models/user-roles.interface';
import RoleIcon from '@/app/[locale]/settings/_lib/components/user-roles/user-roles-card/role-icon';
import UserRolesCardActions from './user-roles-card-actions';
import UserRolesCardTitle from './user-roles-card-title';
import styles from './user-roles.module.css';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {useUserRolesCard} from '@settings/_lib/hooks/user-roles/use-user-roles-card';

const UserRolesCard = ({
	role,
	onClickDelete,
	onClickEdit,
	onClickRestore
}: IUserRolesCardProps): ReactNode => {
	const {localizedName, headerBg, iconBg} = useUserRolesCard(role);

	return (
		<KbListPrimaryCard schema={{h: '250', pos: 'relative', radius: 'lg'}}>
			<CardSection bg={headerBg} h="142" mb="24">
				<Center h="100%" w="100%">
					<RoleIcon icon={role.icon} bg={iconBg} />
				</Center>
			</CardSection>
			<Box className={!role.fixed ? styles.actionWrapper : ''}>
				<UserRolesCardTitle name={localizedName} />
				<UserRolesCardActions
					role={role}
					fixed={role.fixed}
					deleted={role.deleted}
					onClickEdit={onClickEdit}
					onClickDelete={onClickDelete}
					onClickRestore={onClickRestore}
				/>
			</Box>
		</KbListPrimaryCard>
	);
};

export default UserRolesCard;
