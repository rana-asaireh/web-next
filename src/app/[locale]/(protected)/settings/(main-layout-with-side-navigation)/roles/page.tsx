'use client';

import {useUserRolesList} from '@settings/_lib/hooks/user-roles/use-user-roles-list';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import UserRolesHeaderButtons from '@settings/_lib/components/user-roles/user-roles-header-buttons';
import UserRolesList from '@settings/_lib/components/user-roles/user-roles-list/user-roles-list';
import {useUserRolesActions} from '@settings/_lib/hooks/user-roles/use-user-roles-actions';
import UserRolesListLoading from '@settings/_lib/components/user-roles/user-roles-list-loading/user-roles-list-loading';
import {ROLES_LINKS} from '@settings/_lib/constants/api';

const RolesPage = (): React.ReactNode => {
	const {userRolesListData, isLoadingUserRolesList, userRolesListError} = useUserRolesList();

	const {onClickEdit, onClickAddButton} = useUserRolesActions();

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<UserRolesHeaderButtons onClickAddButton={onClickAddButton} />}
			isLoading={isLoadingUserRolesList}
			page={userRolesListData?.page}
			pages={userRolesListData?.totalPages}
			error={userRolesListError}
			totalDocs={userRolesListData?.totalDocs}
			numberOfRightActions={2}
			contentLoading={<UserRolesListLoading />}
			searchCustomConfigs={{customSearchKey: 'name'}}
			searchResetConfig={{
				keysToRevalidate: [ROLES_LINKS.GET_ALL_ROLES]
			}}
		>
			<UserRolesList userRolesListData={userRolesListData} onClickEdit={onClickEdit} />
		</KbPrimaryListLayout>
	);
};
export default RolesPage;
