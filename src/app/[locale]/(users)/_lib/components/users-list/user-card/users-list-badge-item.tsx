import React from 'react';
import {Alert, Center} from '@mantine/core';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {IUserBadgeItemProps} from '@/app/[locale]/(users)/_lib/models/users-list.interface';

const UsersListBadgeItem = ({
	item,
	getChipTitle,
	isRenderedInModal = false
}: IUserBadgeItemProps): React.ReactElement => {
	return (
		<Alert
			color="primary"
			bg="primary.1"
			p="sm"
			px={isRenderedInModal ? 'md' : 'sm'}
			miw={isRenderedInModal ? 'auto' : '25%'}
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
