import React from 'react';
import {Alert, Center} from '@mantine/core';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {useUsersListCardBadges} from '@users/_lib/hooks/users-list/use-users-list-card-badges';
import {IUserBadgeItemProps} from '@users/_lib/models/users-list.interface';

const UsersListBadgeItem = ({
	item,
	isRenderedInModal = false,
	clickable = false
}: IUserBadgeItemProps): React.ReactElement => {
	const {getChipTitle, handleRedirectToRoleView, isRedirecting} =
		useUsersListCardBadges({
			data: [item],
			clickable
		});

	const handleAlertClick = () => {
		handleRedirectToRoleView(item);
	};

	const isClickable = clickable && !isRedirecting;

	return (
		<Alert
			color="primary"
			bg="primary.1"
			p="sm"
			px={isRenderedInModal ? 'md' : 'sm'}
			miw={isRenderedInModal ? 'auto' : '25%'}
			onClick={isClickable ? handleAlertClick : undefined}
			className={isClickable ? 'cursor-pointer' : undefined}
		>
			<Center w="100%">
				<KbTruncatedText
					tooltipText={getChipTitle(item)}
					textSchema={{
						fw: 500,
						fz: 'sm',
						ta: 'center',
						c: 'primary',
						maw: 95
					}}
				>
					{getChipTitle(item)}
				</KbTruncatedText>
			</Center>
		</Alert>
	);
};

export default UsersListBadgeItem;
