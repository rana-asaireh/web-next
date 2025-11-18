'use client';

import {SimpleGrid} from '@mantine/core';
import {ISettingsUsersListResponse} from '@users/_lib/models/users-list.interface';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import UsersListCard from './users-list-card';

const UsersListWrapper = ({
	usersListData
}: {
	usersListData?: ISettingsUsersListResponse;
}): React.ReactNode => {
	const {docs: usersDocs} = usersListData || {};

	return (
		<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
			{usersDocs?.map((user: IAdminUserData) => (
				<UsersListCard user={user} key={user?._id} />
			))}
		</SimpleGrid>
	);
};

export default UsersListWrapper;
