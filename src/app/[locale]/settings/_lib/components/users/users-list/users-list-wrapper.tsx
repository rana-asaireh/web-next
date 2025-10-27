'use client';

import {SimpleGrid} from '@mantine/core';
import {
	ISettingsUser,
	ISettingsUsersListResponse
} from '@settings/_lib/models/settings.users.interface';
import SettingsUsersListCard from './users-list-card';

const UsersListWrapper = ({
	usersListData
}: {
	usersListData?: ISettingsUsersListResponse;
}): React.ReactNode => {
	const {docs: usersDocs} = usersListData || {
		docs: [],
		totalPages: 0,
		page: 1,
		totalDocs: 0
	};

	return (
		<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
			{usersDocs?.map((user: ISettingsUser) => (
				<SettingsUsersListCard user={user} key={user?._id} />
			))}
		</SimpleGrid>
	);
};

export default UsersListWrapper;
