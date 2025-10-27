'use client';

// import {USERS_SETTINGS_LINKS} from '../../_lib/constants/api';
import {useSettingsUsersList} from '../../_lib/hooks/users/use-settings-users-list';

import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';

const UsersListPage = (): React.ReactNode => {
	const {
		settingsUsersListData,
		isLoadingSettingsUsersList,
		settingsUsersListError
	} = useSettingsUsersList();

	return (
		<KbPrimaryListLayout
			// headerSecondaryChildren={
			// 	<UserRolesHeaderButtons onClickAddButton={onClickAddButton} />
			// }
			isLoading={isLoadingSettingsUsersList}
			page={settingsUsersListData?.page}
			pages={settingsUsersListData?.totalPages}
			error={settingsUsersListError}
			totalDocs={settingsUsersListData?.totalDocs}
			numberOfRightActions={2}
			// filterSchemaProps={{
			// 	filterSchema: getUsersSchema(),
			// 	apiLink: USERS_SETTINGS_LINKS.GET_USERS_LIST
			// }}
		>
			<>hello</>
		</KbPrimaryListLayout>
	);
};
export default UsersListPage;
