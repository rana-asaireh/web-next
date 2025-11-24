import {IAdminUserData, IRole} from '@users/_lib/models/user-data.interface';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import AdminUserBasicInfo from '../../admin-user-basic-info/admin-user-basic-info';
import {useTranslations} from 'next-intl';
import {Flex, Stack, Text} from '@mantine/core';
import {KbListSecondaryCardActions} from '@/app/[locale]/(core-adapter)/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import GrantedUsersBadgesList from '../granted-users-badges-list/granted-users-badges-list';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbBadge} from '@/app/[locale]/(core-adapter)/_lib/components/kb-badge/kb-badge';

const GrantedUsersCard = ({user}: {user: IAdminUserData}): React.ReactNode => {
	const t = useTranslations('users');
	const tCore = useTranslations('core');

	const item: IKbListCardItem = {
		...user,
		name: user.full_name || user.email,
		translations: {},
		canEdit: true,
		canDeleted: false,
		canRestore: false,
		type: 'User'
	};

	const handleEdit = ({item: _item}: {item: IKbListCardItem}): void => {
		// TODO: Implement edit handler to open delegation edit modal
	};

	return (
		<KbListPrimaryCard key={user._id}>
			<Stack gap="md">
				<Flex justify="space-between">
					<AdminUserBasicInfo user={user} t={t} />
					<KbListSecondaryCardActions
						item={item}
						requiredPermissions={{
							add: [],
							edit: [USER_PERMISSIONS.ADMINS_UPDATE],
							deleteRestore: []
						}}
						t={tCore}
						onClickEditButton={handleEdit}
						itemTitle={user.full_name}
					/>
				</Flex>
				<GrantedUsersBadgesList
					title={t('delegated_users_roles_title')}
					modalTitle={t('delegated_users_roles_title_modal_title')}
					data={user.roles}
				/>
				<GrantedUsersBadgesList
					title={t('delegated_users_org_structures_title')}
					modalTitle={t(
						'delegated_users_org_structures_title_modal_title'
					)}
					data={user.admin_org_structures as unknown as IRole[]}
				/>
				<Stack gap={4}>
					<Text fw={700} size="sm" c={LAYOUT_COLORS.HEADING}>
						{t('delegated_users_delegated_to')}
					</Text>
					<KbBadge
						title={user?.full_name}
						miw={{base: '100%', md: '25%'}}
						type="primary"
					/>
				</Stack>
				<GrantedUsersBadgesList
					title={t('delegated_users_delegated_roles_title')}
					modalTitle={t(
						'delegated_users_delegated_roles_title_modal_title'
					)}
					data={user?.granted_roles?.roles as unknown as IRole[]}
				/>
			</Stack>
		</KbListPrimaryCard>
	);
};

export default GrantedUsersCard;
