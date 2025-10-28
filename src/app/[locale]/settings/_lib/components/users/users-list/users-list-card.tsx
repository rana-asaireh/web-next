import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Flex} from '@mantine/core';
import {ISettingsUser} from '@settings/_lib/models/settings.users.interface';

import UsersSettingsListCardInfo from './user-card/users-settings-list-card-info';
import UsersSettingsListCardActions from './user-card/users-settings-list-card-actions';

const SettingsUsersListCard = ({
	user
}: {
	user: ISettingsUser;
}): React.ReactNode => {
	const {full_name, job_title, email, phone_number} = user;

	return (
		<KbListPrimaryCard>
			<Flex justify="space-between" direction="column">
				<Flex justify="space-between">
					<UsersSettingsListCardInfo
						fullName={full_name}
						jobTitle={job_title}
						email={email}
						phoneNumber={phone_number}
					/>
					<UsersSettingsListCardActions user={user} />
				</Flex>
				<Flex bg="red">
					<p>User {user.first_name} </p>
				</Flex>
				<Flex bg="green">
					<p>User {user.first_name} </p>
				</Flex>
			</Flex>
		</KbListPrimaryCard>
	);
};

export default SettingsUsersListCard;
