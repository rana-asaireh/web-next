'use client';

import {Box, CardSection, Center} from '@mantine/core';
import {ReactNode} from 'react';
import {IUserRolesCardProps} from '@settings/_lib/models/user-roles.interface';
import GetRoleIcon from '@settings/_lib/utils/get-role-icon';
import UserRolesCardActions from './user-roles-card-actions';
import UserRolesCardTitle from './user-roles-card-title';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useLocale} from 'next-intl';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';

const UserRolesCard = ({
	role,
	onClickDelete,
	onClickEdit,
	onClickRestore
}: IUserRolesCardProps): ReactNode => {
	const locale = useLocale();

	return (
		<KbListPrimaryCard schema={{h: '250', pos: 'relative'}}>
			<CardSection bg={role.fixed ? 'primary.0' : ''} h="142" mb="24">
				<Center h="100%" w="100%">
					<GetRoleIcon
						icon={role.icon}
						bg={role.fixed ? 'primary.1' : 'primary.0'}
					/>
				</Center>
			</CardSection>
			{!role.fixed ? (
				<Box
					style={{
						position: 'absolute',
						top: 120,
						left: 0,
						right: 0,
						bottom: 0,
						zIndex: 2
					}}
				>
					<UserRolesCardTitle
						name={getFieldTranslation({
							field: role,
							locale: locale,
							translationKey: 'name'
						})}
						fixed={role.fixed}
					/>
					<UserRolesCardActions
						role={role}
						fixed={role.fixed}
						deleted={role.deleted}
						onClickEdit={onClickEdit}
						onClickDelete={onClickDelete}
						onClickRestore={onClickRestore}
					/>
				</Box>
			) : (
				<Box>
					<UserRolesCardTitle
						name={getFieldTranslation({
							field: role,
							locale: locale,
							translationKey: 'name'
						})}
						fixed={role.fixed}
					/>
					<UserRolesCardActions
						role={role}
						fixed={role.fixed}
						deleted={role.deleted}
						onClickEdit={onClickEdit}
						onClickDelete={onClickDelete}
						onClickRestore={onClickRestore}
					/>
				</Box>
			)}
		</KbListPrimaryCard>
	);
};

export default UserRolesCard;
