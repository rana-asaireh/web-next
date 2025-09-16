'use client';

import {Text} from '@mantine/core';
import {useUserRolesList} from '@settings/_lib/hooks/user-roles/use-user-roles';
import {RECORD_STATUS_OPTIONS} from '../_lib/constants/record-status.constants';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import UserRolesHeaderButtons from '@settings/_lib/components/user-roles/user-roles-header-buttons';

const RolesPage = (): React.ReactNode => {
	const {userRolesListData, isLoadingUserRolesList, userRolesListError} =
		useUserRolesList({
			defaultStatus: RECORD_STATUS_OPTIONS.ACTIVE
		});

	const onClickAddButton = () => {
		// TODO: Add logic to add new role
	};

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={
				<UserRolesHeaderButtons onClickAddButton={onClickAddButton} />
			}
			isLoading={isLoadingUserRolesList}
			page={userRolesListData?.page}
			pages={userRolesListData?.totalPages}
			error={userRolesListError}
			totalDocs={userRolesListData?.totalDocs}
		>
			<Text>Roles Page</Text>
		</KbPrimaryListLayout>
	);
};
export default RolesPage;
