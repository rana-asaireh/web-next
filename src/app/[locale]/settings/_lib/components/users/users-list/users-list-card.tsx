import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {ISettingsUser} from '@settings/_lib/models/settings.users.interface';

const SettingsUsersListCard = ({
	user
}: {
	user: ISettingsUser;
}): React.ReactNode => {
	return (
		<KbListPrimaryCard>
			<p>User {user.first_name} </p>
		</KbListPrimaryCard>
	);
};

export default SettingsUsersListCard;
