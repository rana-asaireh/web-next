import {SimpleGrid} from '@mantine/core';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {IGrantedUsersListResponse} from '@users/_lib/models/granted-users.interface';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const GrantedUsersList = ({
	usersListData
}: {
	usersListData?: IGrantedUsersListResponse;
}): React.ReactNode => {
	const {docs: usersDocs} = usersListData || {};

	return (
		<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
			{usersDocs?.map((user: IAdminUserData) => (
				<KbListPrimaryCard key={user._id}>
					{user.full_name}
				</KbListPrimaryCard>
			))}
		</SimpleGrid>
	);
};

export default GrantedUsersList;
