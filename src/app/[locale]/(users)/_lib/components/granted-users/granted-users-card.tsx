import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import AdminUserBasicInfo from '@users/_lib/components/admin-user-basic-info/admin-user-basic-info';
import {useTranslations} from 'next-intl';
import {Flex, Stack, Text} from '@mantine/core';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import GrantedUsersBadgesList from '@users/_lib/components/granted-users/granted-users-badges-list';
import {KbBadge} from '@core-adapter/_lib/components/kb-badge/kb-badge';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {IconPencilMinus} from '@tabler/icons-react';
import {GRANTED_USERS_PERMISSIONS} from '@settings/_lib/permissions/settings.granted-users.permissions';
import GrantedUsersDelegatePeriod from '@users/_lib/components/granted-users/granted-users-delegate-period';
import {useEditGrantedUsers} from '@users/_lib/hooks/granted-users/use-edit-granted-users';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import GrantedUsersEditForm from '@users/_lib/components/granted-users/granted-users-edit-form';
import {handleFormErrors} from '@bloovo/web-core/error';

const GrantedUsersCard = ({user}: {user: IAdminUserData}): React.ReactNode => {
	const t = useTranslations('granted-users');
	const {
		openEditGrantedUsersModal,
		closeEditGrantedUsersModal,
		isEditGrantedUsersModalOpened,
		methods,
		onSubmit,
		isLoading,
		delegationFromDate,
		grantedUsersInitialEditSchema
	} = useEditGrantedUsers({user});

	const {
		granted_roles,
		roles,
		admin_org_structures,
		is_delegated,
		full_name,
		_id
	} = user || {};

	return (
		<KbListPrimaryCard key={_id}>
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
							color="misc.5"
							icon={IconPencilMinus}
							onClick={openEditGrantedUsersModal}
						/>
					</KbProtected>
				</Flex>
				<GrantedUsersBadgesList
					title={t('roles_title')}
					modalTitle={t('roles_title')}
					data={roles}
					isClickable={true}
				/>
				<GrantedUsersBadgesList
					title={t('org_structures_title')}
					modalTitle={t('org_structures_title')}
					data={admin_org_structures}
					noDataAvailableMessage={t('no_org_structures_assigned')}
				/>
				<Stack gap={4}>
					<Text fw={700} size="sm" c="misc.5">
						{t('delegated_to')}
					</Text>
					<KbBadge
						title={full_name}
						miw={{base: '100%', md: '25%'}}
						type="primary"
					/>
				</Stack>
				<GrantedUsersBadgesList
					title={t('delegated_roles_title')}
					modalTitle={t('delegated_roles_title')}
					data={granted_roles?.roles}
					isClickable={true}
				/>
				{is_delegated && granted_roles && (
					<GrantedUsersDelegatePeriod grantedRoles={granted_roles} />
				)}
			</Stack>
			<KbModal
				modalSchema={{
					title: t('update_modal_title'),
					type: 'submit',
					closeIcon: true,
					submitLabel: t('submit_label')
				}}
				opened={isEditGrantedUsersModalOpened}
				setOpened={openEditGrantedUsersModal}
				onCloseModal={closeEditGrantedUsersModal}
				onSubmitClick={methods.handleSubmit(onSubmit, handleFormErrors)}
				isModalFooterDisabled={isLoading}
			>
				<GrantedUsersEditForm
					methods={methods}
					grantedUsersInitialEditSchema={
						grantedUsersInitialEditSchema
					}
					delegationFromDate={delegationFromDate}
				/>
			</KbModal>
		</KbListPrimaryCard>
	);
};

export default GrantedUsersCard;
