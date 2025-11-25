import {SimpleGrid} from '@mantine/core';
import {ISettingsUsersListResponse} from '@/app/[locale]/(users)/_lib/models/admin-users-list.interface';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import AdminUsersListCard from '@users/_lib/components/admin-users-list/admin-users-list-card';

const AdminUsersListWrapper = ({
	usersListData
}: {
	usersListData?: ISettingsUsersListResponse;
}): React.ReactNode => {
	const {docs: usersDocs} = usersListData || {};

	return (
		<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
			{usersDocs?.map((user: IAdminUserData) => (
				<AdminUsersListCard user={user} key={user._id} />
			))}
		</SimpleGrid>
	);
};

export default AdminUsersListWrapper;
