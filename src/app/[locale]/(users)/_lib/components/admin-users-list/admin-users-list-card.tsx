import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Box, Flex, Stack} from '@mantine/core';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import AdminUserBasicInfo from '@users/_lib/components/admin-user-basic-info/admin-user-basic-info';
import UsersListCardActions from '@users/_lib/components/admin-users-list/user-card/users-list-card-actions';
import UsersListBadgesSection from '@users/_lib/components/admin-users-list/user-card/users-list-badges-section';
import {useTranslations} from 'next-intl';

const AdminUsersListCard = ({
	user
}: {
	user: IAdminUserData;
}): React.ReactNode => {
	const t = useTranslations('users_list');
	const {roles, admin_org_structures} = user;

	return (
		<KbListPrimaryCard>
			<Stack gap="sm">
				<Flex justify="space-between" align="flex-start">
					<AdminUserBasicInfo user={user} t={t} />
					<UsersListCardActions user={user} />
				</Flex>
				<Box>
					<UsersListBadgesSection
						title={t('user_roles_title')}
						data={roles}
						modalTitle={t('user_roles_title')}
						noDataAvailableMessage={t('no_roles_assigned')}
						isClickable={true}
					/>
				</Box>
				<Box>
					<UsersListBadgesSection
						title={t('org_structures_title')}
						data={admin_org_structures}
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

export default AdminUsersListCard;
