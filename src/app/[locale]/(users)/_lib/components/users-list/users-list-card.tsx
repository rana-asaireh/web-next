import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Box, Flex} from '@mantine/core';
import {ISettingsUser} from '@settings/_lib/models/settings.users.interface';

import UserListContactInfo from './user-card/users-list-contact-info';
import UsersListCardActions from './user-card/users-list-card-actions';
import UsersListBadgesSection from './user-card/users-list-badges-section';
import {useTranslations} from 'next-intl';

const UsersListCard = ({user}: {user: ISettingsUser}): React.ReactNode => {
	const t = useTranslations('settings_users_list');

	return (
		<KbListPrimaryCard>
			<Flex justify="space-between" direction="column" gap="sm">
				<Flex justify="space-between" align="flex-start">
					<UserListContactInfo user={user} />
					<UsersListCardActions user={user} />
				</Flex>
				<Box w="100%">
					<UsersListBadgesSection
						title={t('user_roles_title')}
						data={user.roles}
						variant="roles"
						noDataAvailableMessage={t('no_roles_assigned')}
						allowBadgeClick={true}
					/>
				</Box>
				<Box w="100%">
					<UsersListBadgesSection
						title={t('org_structures_title')}
						data={user.admin_org_structures}
						variant="org_structures"
						noDataAvailableMessage={t(
							'no_organization_structure_assigned'
						)}
						allowBadgeClick={false}
					/>
				</Box>
			</Flex>
		</KbListPrimaryCard>
	);
};

export default UsersListCard;
