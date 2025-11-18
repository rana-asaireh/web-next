import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Box, Flex, Stack} from '@mantine/core';
import {IUser} from '@users/_lib/models/user-data.interface';
import {IUserBadgeItem} from '@users/_lib/models/users-list.interface';

import UserListContactInfo from '@users/_lib/components/users-list/user-card/users-list-contact-info';
import UsersListCardActions from '@users/_lib/components/users-list/user-card/users-list-card-actions';
import UsersListBadgesSection from '@users/_lib/components/users-list/user-card/users-list-badges-section';
import {useTranslations} from 'next-intl';

const UsersListCard = ({user}: {user: IUser}): React.ReactNode => {
	const t = useTranslations('users_list');
	const {roles, admin_org_structures} = user;

	return (
		<KbListPrimaryCard>
			<Stack gap="sm">
				<Flex justify="space-between" align="flex-start">
					<UserListContactInfo user={user} />
					<UsersListCardActions user={user} />
				</Flex>
				<Box w="100%">
					<UsersListBadgesSection
						title={t('user_roles_title')}
						data={roles}
						modalTitle={t('user_roles_title')}
						noDataAvailableMessage={t('no_roles_assigned')}
					/>
				</Box>
				<Box w="100%">
					<UsersListBadgesSection
						title={t('org_structures_title')}
						data={admin_org_structures as IUserBadgeItem[]}
						modalTitle={t('org_structures_title')}
						noDataAvailableMessage={t(
							'no_organization_structure_assigned'
						)}
					/>
				</Box>
			</Stack>
		</KbListPrimaryCard>
	);
};

export default UsersListCard;
