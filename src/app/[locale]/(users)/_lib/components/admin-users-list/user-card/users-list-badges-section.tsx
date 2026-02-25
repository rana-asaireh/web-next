import React, {ReactNode} from 'react';
import {Box, Flex, Stack, Text} from '@mantine/core';
import {IUsersListBadgesSectionProps} from '@users/_lib/models/admin-users-list.interface';
import {KbBadge} from '@core-adapter/_lib/components/kb-badge/kb-badge';
import {useBadges} from '@users/_lib/hooks/use-badge';
import BadgesModal from '@users/_lib/components/badges-modal/badges-modal';
import {useTranslations} from 'next-intl';
import UserListBadgeDescription from '@users/_lib/components/admin-users-list/user-card/user-list-badge-description';

const UsersListBadgesSection = ({
	title,
	data,
	modalTitle,
	noDataAvailableMessage = '',
	isClickable = false
}: IUsersListBadgesSectionProps): ReactNode => {
	const t = useTranslations('users_list');
	const {dataToDisplay, hasMore, getChipTitle, handleRedirectToRoleView} = useBadges({
		data
	});

	return (
		<Stack gap={4}>
			<Text fw={700} size="sm" c="misc.5">
				{title}
			</Text>
			<Box>
				{!data?.length ? (
					<KbBadge title={noDataAvailableMessage} type="warning" />
				) : (
					<Flex gap="xs" w="100%" wrap={{base: 'wrap', md: 'nowrap'}}>
						{dataToDisplay.map((badgeItem) => (
							<KbBadge
								onClick={
									isClickable && !badgeItem?.fixed && handleRedirectToRoleView
										? () => handleRedirectToRoleView(badgeItem)
										: undefined
								}
								key={badgeItem?._id}
								miw={{base: '100%', md: '25%'}}
								type="primary"
								flex={hasMore ? {base: 'unset', md: 1} : undefined}
								rightSection={badgeItem?.fixed && <UserListBadgeDescription badgeItem={badgeItem} />}
								title={getChipTitle(badgeItem)}
							/>
						))}
						{hasMore && <BadgesModal title={modalTitle} data={data} t={t} isClickable={isClickable} />}
					</Flex>
				)}
			</Box>
		</Stack>
	);
};

export default UsersListBadgesSection;
