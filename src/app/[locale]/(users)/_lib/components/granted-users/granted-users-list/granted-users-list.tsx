import {SimpleGrid} from '@mantine/core';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {IGrantedUsersListResponse} from '@users/_lib/models/granted-users.interface';
import GrantedUsersCard from '@users/_lib/components/granted-users/granted-users-card/granted-users-card';

const GrantedUsersList = ({
	usersListData
}: {
	usersListData?: IGrantedUsersListResponse;
}): React.ReactNode => {
	const {docs: usersDocs} = usersListData || {};

	return (
		<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
			{usersDocs?.map((user: IAdminUserData) => (
				<GrantedUsersCard user={user} key={user._id} />
			))}
		</SimpleGrid>
	);
};

export default GrantedUsersList;
