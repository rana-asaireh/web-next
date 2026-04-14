'use client';

import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {useAdminUsersList} from '@users/_lib/hooks/admin-users-list/use-admin-users-list';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useLocale, useTranslations} from 'next-intl';
import {getAdminUsersListFilterSettingsSchema} from '@users/_lib/utils/admin-users-list-settings-schema';
import AdminUsersListHeaderButtons from '@users/_lib/components/admin-users-list/admin-user-list-header-buttons';
import AdminUsersListSkeleton from '@users/_lib/components/admin-users-list/admin-user-list-skeleton';
import AdminUsersListWrapper from '@users/_lib/components/admin-users-list/admin-users-list-wrapper';

const UsersListPage = (): React.ReactNode => {
	const t = useTranslations('users_list');
	const locale = useLocale();
	const {settingsUsersListData, isLoadingSettingsUsersList, settingsUsersListError} = useAdminUsersList();

	const {page, totalPages, totalDocs} = settingsUsersListData || {};

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<AdminUsersListHeaderButtons />}
			isLoading={isLoadingSettingsUsersList}
			page={page}
			pages={totalPages}
			error={settingsUsersListError}
			totalDocs={totalDocs}
			numberOfRightActions={4}
			filterSchemaProps={{
				filterSchema: getAdminUsersListFilterSettingsSchema({
					locale,
					t
				}),
				apiLink: ADMIN_USERS_APIS.GET_USERS_LIST
			}}
			searchCustomConfigs={{customSearchKey: 'name'}}
			contentLoading={<AdminUsersListSkeleton />}
			searchResetConfig={{
				keysToRevalidate: [ADMIN_USERS_APIS.GET_USERS_LIST]
			}}
		>
			<AdminUsersListWrapper usersListData={settingsUsersListData} />
		</KbPrimaryListLayout>
	);
};
export default UsersListPage;
