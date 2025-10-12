'use client';

import {useUserRolesList} from '@settings/_lib/hooks/user-roles/use-user-roles-list';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import UserRolesHeaderButtons from '@settings/_lib/components/user-roles/user-roles-header-buttons';
import UserRolesList from '@/app/[locale]/settings/_lib/components/user-roles/user-roles-list/user-roles-list';
import {useUserRolesActions} from '@settings/_lib/hooks/user-roles/use-user-roles-actions';
import UserRolesListLoading from '../_lib/components/user-roles/user-roles-list-loading/user-roles-list-loading';

const RolesPage = (): React.ReactNode => {
	const {userRolesListData, isLoadingUserRolesList, userRolesListError} =
		useUserRolesList();

	const {onClickEdit, onClickAddButton, isPending} = useUserRolesActions();

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={
				<UserRolesHeaderButtons
					onClickAddButton={onClickAddButton}
					isPending={isPending}
				/>
			}
			isLoading={isLoadingUserRolesList}
			page={userRolesListData?.page}
			pages={userRolesListData?.totalPages}
			error={userRolesListError}
			totalDocs={userRolesListData?.totalDocs}
			numberOfRightActions={2}
			contentLoading={<UserRolesListLoading />}
			searchCustomConfigs={{customSearchKey: 'name'}}
		>
			<UserRolesList
				userRolesListData={userRolesListData}
				onClickEdit={onClickEdit}
				isPending={isPending}
			/>
		</KbPrimaryListLayout>
	);
};
export default RolesPage;
