'use client';

import {useUserRolesList} from '@settings/_lib/hooks/user-roles/use-user-roles-list';
import {RECORD_STATUS_OPTIONS} from '../_lib/constants/record-status.constants';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import UserRolesHeaderButtons from '@settings/_lib/components/user-roles/user-roles-header-buttons';
import UserRolesList from '@/app/[locale]/settings/_lib/components/user-roles/user-roles-list/user-roles-list';
import KbConfirmationModal from '@core-adapter/_lib/components/kb-confirmation-modal/kb-confirmation-modal';
import {useTranslations} from 'next-intl';
import {useUserRolesActions} from '@settings/_lib/hooks/user-roles/use-user-roles-actions';

const RolesPage = (): React.ReactNode => {
	const t = useTranslations('user_roles_settings');
	const tCore = useTranslations('core');
	const {userRolesListData, isLoadingUserRolesList, userRolesListError} =
		useUserRolesList({
			defaultStatus: RECORD_STATUS_OPTIONS.ACTIVE
		});

	const {
		onClickDelete,
		onClickRestore,
		onClickEdit,
		roleToDelete,
		isDeleteModalOpen,
		onCloseDeleteModal,
		onConfirmDelete,
		onClickAddButton,
		roleToRestore,
		isRestoreModalOpen,
		onCloseRestoreModal,
		onConfirmRestore
	} = useUserRolesActions();

	return (
		<>
			<KbPrimaryListLayout
				headerSecondaryChildren={
					<UserRolesHeaderButtons
						onClickAddButton={onClickAddButton}
					/>
				}
				isLoading={isLoadingUserRolesList}
				page={userRolesListData?.page}
				pages={userRolesListData?.totalPages}
				error={userRolesListError}
				totalDocs={userRolesListData?.totalDocs}
			>
				<UserRolesList
					userRolesListData={userRolesListData}
					onClickDelete={onClickDelete}
					onClickRestore={onClickRestore}
					onClickEdit={onClickEdit}
					isLoading={isLoadingUserRolesList}
				/>
			</KbPrimaryListLayout>
			<KbConfirmationModal
				title={t('delete_title')}
				message={t('delete_content', {
					roleName: roleToDelete?.name ?? ''
				})}
				opened={isDeleteModalOpen}
				onClose={onCloseDeleteModal}
				onConfirm={onConfirmDelete}
				closeLabel={tCore('close')}
			/>
			<KbConfirmationModal
				title={t('restore_title')}
				message={t('restore_content', {
					roleName: roleToRestore?.name ?? ''
				})}
				opened={isRestoreModalOpen}
				onClose={onCloseRestoreModal}
				onConfirm={onConfirmRestore}
				closeLabel={tCore('close')}
			/>
		</>
	);
};
export default RolesPage;
