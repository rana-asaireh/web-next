'use client';

import {USERS_SETTINGS_LINKS} from '@settings/_lib/constants/api';
import {useSettingsUsersList} from '@settings/_lib/hooks/users/use-settings-users-list';

import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useLocale, useTranslations} from 'next-intl';
import {getUsersListSettingsSchema} from '@settings/_lib/utils/users/users-list/users-list.settings.schema';
import UsersListWrapper from '@settings/_lib/components/users/users-list/users-list-wrapper';
import UsersListHeaderButtons from '@settings/_lib/components/users/users-list/user-list-header-bottons';
import UsersListContentLoading from '../../_lib/components/users/users-list/user-list-content';

const UsersListPage = (): React.ReactNode => {
	const t = useTranslations('settings_users_list');
	const locale = useLocale();
	const {
		settingsUsersListData,
		isLoadingSettingsUsersList,
		settingsUsersListError
	} = useSettingsUsersList();

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<UsersListHeaderButtons t={t} />}
			// isLoading={false}
			isLoading={isLoadingSettingsUsersList}
			page={settingsUsersListData?.page}
			pages={settingsUsersListData?.totalPages}
			error={settingsUsersListError}
			totalDocs={settingsUsersListData?.totalDocs}
			numberOfRightActions={4}
			filterSchemaProps={{
				filterSchema: getUsersListSettingsSchema({locale, t}),
				apiLink: USERS_SETTINGS_LINKS.GET_USERS_LIST
			}}
			searchCustomConfigs={{customSearchKey: 'name'}}
			contentLoading={<UsersListContentLoading />}
		>
			<UsersListWrapper usersListData={settingsUsersListData} />
		</KbPrimaryListLayout>
	);
};
export default UsersListPage;
