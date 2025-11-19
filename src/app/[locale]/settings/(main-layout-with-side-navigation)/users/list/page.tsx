'use client';

import {USERS_APIS} from '@users/_lib/constants/apis';
import {useAdminUsersList} from '@/app/[locale]/(users)/_lib/hooks/users-list/use-admin-users-list';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useLocale, useTranslations} from 'next-intl';
import {getUsersListFilterSettingsSchema} from '@/app/[locale]/(users)/_lib/utils/admin-users-list-settings-schema';
import UsersListHeaderButtons from '@users/_lib/components/admin-users-list/user-list-header-buttons';
import UsersListSkeleton from '@users/_lib/components/admin-users-list/user-list-skeleton';
import AdminUsersListWrapper from '@users/_lib/components/admin-users-list/admin-users-list-wrapper';

const UsersListPage = (): React.ReactNode => {
	const t = useTranslations('users_list');
	const locale = useLocale();
	const {
		settingsUsersListData,
		isLoadingSettingsUsersList,
		settingsUsersListError
	} = useAdminUsersList();

	const {page, totalPages, totalDocs} = settingsUsersListData || {};

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<UsersListHeaderButtons />}
			isLoading={isLoadingSettingsUsersList}
			page={page}
			pages={totalPages}
			error={settingsUsersListError}
			totalDocs={totalDocs}
			numberOfRightActions={4}
			filterSchemaProps={{
				filterSchema: getUsersListFilterSettingsSchema({locale, t}),
				apiLink: USERS_APIS.GET_USERS_LIST
			}}
			searchCustomConfigs={{customSearchKey: 'name'}}
			contentLoading={<UsersListSkeleton />}
		>
			<AdminUsersListWrapper usersListData={settingsUsersListData} />
		</KbPrimaryListLayout>
	);
};
export default UsersListPage;
