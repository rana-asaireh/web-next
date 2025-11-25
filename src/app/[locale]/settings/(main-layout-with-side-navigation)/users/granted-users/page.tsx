'use client';

import React, {ReactNode} from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useGrantedUsers} from '@users/_lib/hooks/granted-users/use-granted-users';
import GrantedUsersList from '@users/_lib/components/granted-users/granted-users-list/granted-users-list';
import {Box} from '@mantine/core';
import {USERS_APIS} from '@users/_lib/constants/apis';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {useLocale} from 'next-intl';
import {getGrantedUsersFilterSchema} from '@users/_lib/utils/granted-users-schema';
import GrantedUsersSkeleton from '@/app/[locale]/(users)/_lib/components/granted-users/granted-users-list-skeleton/granted-users-skeleton';

const GrantedUsersPage = (): ReactNode => {
	const locale = useLocale();
	const {
		grantedUsersListData,
		isLoadingGrantedUsersList,
		grantedUsersListError
	} = useGrantedUsers();
	const {page, totalPages, totalDocs} = grantedUsersListData || {};

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={
				<Box w="100%">
					<DropdownStatusSearch
						revalidateApiKey={USERS_APIS.GET_USERS_LIST}
						name="status"
					/>
				</Box>
			}
			filterSchemaProps={{
				filterSchema: getGrantedUsersFilterSchema({locale}),
				apiLink: USERS_APIS.GET_USERS_LIST
			}}
			isLoading={isLoadingGrantedUsersList}
			page={page}
			pages={totalPages}
			error={grantedUsersListError}
			totalDocs={totalDocs}
			numberOfRightActions={1}
			searchCustomConfigs={{customSearchKey: 'name'}}
			contentLoading={<GrantedUsersSkeleton />}
		>
			<GrantedUsersList usersListData={grantedUsersListData} />
		</KbPrimaryListLayout>
	);
};

export default GrantedUsersPage;
