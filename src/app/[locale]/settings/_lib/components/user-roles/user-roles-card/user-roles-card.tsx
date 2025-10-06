'use client';

import {Box, Card, Center} from '@mantine/core';
import {ReactNode} from 'react';
import {IUserRolesCardProps} from '@settings/_lib/models/user-roles.interface';
import RoleIcon from '@settings/_lib/components/user-roles/user-roles-card/role-icon';
import UserRolesCardActions from './user-roles-card-actions';
import UserRolesCardTitle from './user-roles-card-title';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useLocale} from 'next-intl';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const UserRolesCard = ({role, onClickEdit}: IUserRolesCardProps): ReactNode => {
	const locale = useLocale();

	return (
		<KbListPrimaryCard>
			<Box h="250">
				<Card.Section
					bg={role.fixed ? 'primary.1' : ''}
					h="142"
					mb={role.fixed ? '24' : '-16'}
				>
					<Center h="100%" w="100%">
						<RoleIcon
							icon={role.icon}
							bg={role.fixed ? 'primary.1' : 'primary.0'}
						/>
					</Center>
				</Card.Section>
				<Box>
					<UserRolesCardTitle
						name={getFieldTranslation({
							field: role,
							locale: locale,
							translationKey: 'name'
						})}
					/>
					<UserRolesCardActions
						role={role}
						fixed={role.fixed}
						deleted={role.deleted}
						onClickEdit={onClickEdit}
					/>
				</Box>
			</Box>
		</KbListPrimaryCard>
	);
};

export default UserRolesCard;
