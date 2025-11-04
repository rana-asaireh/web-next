'use client';

import {USERS_SETTINGS_LINKS} from '@settings/_lib/constants/api';
import {useUsersList} from '@/app/[locale]/(users)/_lib/hooks/users-list/use-users-list';

import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useLocale, useTranslations} from 'next-intl';
import {getUsersListSettingsSchema} from '@settings/_lib/utils/users/users-list/users-list.settings.schema';
import UsersListHeaderButtons from '@users/_lib/components/users-list/user-list-header-buttons';
import UsersListSkeleton from '@users/_lib/components/users-list/user-list-skeleton';
import UsersListWrapper from '@users/_lib/components/users-list/users-list-wrapper';

const UsersListPage = (): React.ReactNode => {
	const t = useTranslations('settings_users_list');
	const locale = useLocale();
	const {
		settingsUsersListData,
		isLoadingSettingsUsersList,
		settingsUsersListError
	} = useUsersList();

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<UsersListHeaderButtons />}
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
			contentLoading={<UsersListSkeleton />}
		>
			<UsersListWrapper usersListData={settingsUsersListData} />
		</KbPrimaryListLayout>
	);
};
export default UsersListPage;
