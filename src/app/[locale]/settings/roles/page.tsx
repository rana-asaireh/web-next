'use client';

import {useUserRolesList} from '@settings/_lib/hooks/user-roles/use-user-roles-list';
import {RECORD_STATUS_OPTIONS} from '../_lib/constants/record-status.constants';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import UserRolesHeaderButtons from '@settings/_lib/components/user-roles/user-roles-header-buttons';
import UserRolesList from '@/app/[locale]/settings/_lib/components/user-roles/user-roles-list/user-roles-list';
import {useUserRolesActions} from '@settings/_lib/hooks/user-roles/use-user-roles-actions';
import {useTranslations} from 'next-intl';

const RolesPage = (): React.ReactNode => {
	useTranslations('user_roles_settings');
	const {userRolesListData, isLoadingUserRolesList, userRolesListError} =
		useUserRolesList({
			defaultStatus: RECORD_STATUS_OPTIONS.ACTIVE
		});

	const {onClickDelete, onClickRestore, onClickEdit, onClickAddButton} =
		useUserRolesActions();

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
		</>
	);
};
export default RolesPage;
