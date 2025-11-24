import {IAdminUserData, IRole} from '@users/_lib/models/user-data.interface';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import AdminUserBasicInfo from '../../admin-user-basic-info/admin-user-basic-info';
import {useTranslations} from 'next-intl';
import {Flex, Stack, Text} from '@mantine/core';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import GrantedUsersBadgesList from '../granted-users-badges-list/granted-users-badges-list';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbBadge} from '@/app/[locale]/(core-adapter)/_lib/components/kb-badge/kb-badge';
import KbProtected from '@/app/[locale]/(core-adapter)/_lib/components/kb-protected/kb-protected';
import {IconPencilMinus} from '@tabler/icons-react';
import {GRANTED_USERS_PERMISSIONS} from '@/app/[locale]/settings/_lib/permissions/settings.granted-users.permissions';
import GrantedUsersDelegatePeriod from '../granted-users-delegate-period/granted-users-delegate-period';

const GrantedUsersCard = ({user}: {user: IAdminUserData}): React.ReactNode => {
	const t = useTranslations('granted-users');

	const handleEdit = ({user: _item}: {user: IAdminUserData}): void => {
		// TODO: Implement edit handler to open delegation edit modal
	};

	return (
		<KbListPrimaryCard key={user._id}>
			<Stack gap="md">
				<Flex justify="space-between">
					<AdminUserBasicInfo
						user={user}
						t={t}
						staticRowLayout={true}
					/>

					<KbProtected
						{...GRANTED_USERS_PERMISSIONS.canEditGrantedUsers()}
					>
						<KbCardActionButton
							color={LAYOUT_COLORS.HEADING}
							icon={IconPencilMinus}
							onClick={() => handleEdit({user})}
						/>
					</KbProtected>
				</Flex>
				<GrantedUsersBadgesList
					title={t('roles_title')}
					modalTitle={t('roles_title_modal_title')}
					data={user.roles}
				/>
				<GrantedUsersBadgesList
					title={t('org_structures_title')}
					modalTitle={t('org_structures_title_modal_title')}
					data={user.admin_org_structures as unknown as IRole[]}
				/>
				<Stack gap={4}>
					<Text fw={700} size="sm" c={LAYOUT_COLORS.HEADING}>
						{t('delegated_to')}
					</Text>
					<KbBadge
						title={user?.full_name}
						miw={{base: '100%', md: '25%'}}
						type="primary"
					/>
				</Stack>
				<GrantedUsersBadgesList
					title={t('delegated_roles_title')}
					modalTitle={t('delegated_roles_title_modal_title')}
					data={user?.granted_roles?.roles}
				/>
				{user.is_delegated && user.granted_roles && (
					<GrantedUsersDelegatePeriod
						grantedRoles={user.granted_roles}
					/>
				)}
			</Stack>
		</KbListPrimaryCard>
	);
};

export default GrantedUsersCard;
