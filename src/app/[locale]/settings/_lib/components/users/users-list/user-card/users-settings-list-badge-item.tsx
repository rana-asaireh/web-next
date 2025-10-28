import React from 'react';
import {Alert, Center} from '@mantine/core';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {IUserBadgeItem} from '@settings/_lib/models/settings.users.interface';

interface IUserBadgeItemProps {
	item: IUserBadgeItem;
	getChipTitle: (chipData: IUserBadgeItem) => string;
}

const UsersSettingsListBadgeItem = ({
	item,
	getChipTitle
}: IUserBadgeItemProps): React.ReactElement => {
	return (
		<Alert color="success" bg="success.0" p="xs" miw="25%">
			<Center w="100%">
				<KbTruncatedText
					tooltipText={getChipTitle(item)}
					textSchema={{
						fw: 500,
						fz: 'sm',
						ta: 'center',
						c: 'success',
						maw: 95
					}}
				>
					{getChipTitle(item)}
				</KbTruncatedText>
			</Center>
		</Alert>
	);
};

export default UsersSettingsListBadgeItem;
