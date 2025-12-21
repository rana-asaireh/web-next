'use client';

import React, {ReactNode} from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useGrantedUsers} from '@users/_lib/hooks/granted-users/use-granted-users';
import GrantedUsersList from '@users/_lib/components/granted-users/granted-users-list';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {useLocale} from 'next-intl';
import {getGrantedUsersFilterSchema} from '@users/_lib/utils/granted-users-schema';
import GrantedUsersSkeleton from '@users/_lib/components/granted-users/granted-users-skeleton';
import GrantedUsersStatus from '@users/_lib/components/granted-users/granted-users-status';

const GrantedUsersPage = (): ReactNode => {
	const locale = useLocale();
	const {grantedUsersListData, isLoadingGrantedUsersList, grantedUsersListError} = useGrantedUsers();
	const {page, totalPages, totalDocs} = grantedUsersListData || {};

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<GrantedUsersStatus />}
			filterSchemaProps={{
				filterSchema: getGrantedUsersFilterSchema({locale}),
				apiLink: ADMIN_USERS_APIS.GET_USERS_LIST
			}}
			isLoading={isLoadingGrantedUsersList}
			page={page}
			pages={totalPages}
			error={grantedUsersListError}
			totalDocs={totalDocs}
			numberOfRightActions={1}
			searchCustomConfigs={{customSearchKey: 'name'}}
			contentLoading={<GrantedUsersSkeleton />}
			searchResetConfig={{
				keysToRevalidate: [ADMIN_USERS_APIS.GET_USERS_LIST]
			}}
		>
			<GrantedUsersList usersListData={grantedUsersListData} />
		</KbPrimaryListLayout>
	);
};

export default GrantedUsersPage;
