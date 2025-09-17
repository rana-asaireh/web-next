'use client';

import {useUserRolesList} from '@settings/_lib/hooks/user-roles/use-user-roles';
import {RECORD_STATUS_OPTIONS} from '../_lib/constants/record-status.constants';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import UserRolesHeaderButtons from '@settings/_lib/components/user-roles/user-roles-header-buttons';
import UserRolesList from '@settings/_lib/components/user-roles-list/user-roles-list';
import KbConfirmationModal from '@core-adapter/_lib/components/kb-confirmation-modal/kb-confirmation-modal';
import {useTranslations} from 'next-intl';

const RolesPage = (): React.ReactNode => {
	const t = useTranslations('user_roles_settings');
	const tCore = useTranslations('core');
	const {
		userRolesListData,
		isLoadingUserRolesList,
		userRolesListError,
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
	} = useUserRolesList({
		defaultStatus: RECORD_STATUS_OPTIONS.ACTIVE
	});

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
					roles={userRolesListData?.docs || []}
					onClickDelete={onClickDelete}
					onClickRestore={onClickRestore}
					onClickEdit={onClickEdit}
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
