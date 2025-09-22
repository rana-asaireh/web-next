'use client';

import {useUserRolesList} from '@settings/_lib/hooks/user-roles/use-user-roles-list';
import {RECORD_STATUS_OPTIONS} from '../_lib/constants/record-status.constants';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import UserRolesHeaderButtons from '@settings/_lib/components/user-roles/user-roles-header-buttons';
import UserRolesList from '@/app/[locale]/settings/_lib/components/user-roles/user-roles-list/user-roles-list';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useTranslations} from 'next-intl';
import {Text} from '@mantine/core';
import {useUserRolesActions} from '@settings/_lib/hooks/user-roles/use-user-roles-actions';
import {MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';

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
			<KbModal
				opened={isDeleteModalOpen}
				setOpened={(o) => !o && onCloseDeleteModal()}
				onSubmitClick={() => {
					onConfirmDelete();
					onCloseDeleteModal();
				}}
				allowedUserTypes={[]}
				modalSchema={{
					title: t('delete_title'),
					size: 'md',
					closeIcon: true,
					closeLabel: tCore('close'),
					type: MODAL_TYPE.DANGER as TypeModal
				}}
				onCloseModal={onCloseDeleteModal}
			>
				<Text size="sm">
					{t('delete_content', {roleName: roleToDelete?.name ?? ''})}
				</Text>
			</KbModal>
			<KbModal
				opened={isRestoreModalOpen}
				setOpened={(o) => !o && onCloseRestoreModal()}
				onSubmitClick={() => {
					onConfirmRestore();
					onCloseRestoreModal();
				}}
				allowedUserTypes={[]}
				modalSchema={{
					title: t('restore_title'),
					size: 'md',
					closeIcon: true,
					closeLabel: tCore('close')
				}}
				onCloseModal={onCloseRestoreModal}
			>
				<Text size="sm">
					{t('restore_content', {
						roleName: roleToRestore?.name ?? ''
					})}
				</Text>
			</KbModal>
		</>
	);
};
export default RolesPage;
