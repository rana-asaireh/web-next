import React, {ReactNode} from 'react';
import {Flex, Stack, Text} from '@mantine/core';
import {KbBadge} from '@core-adapter/_lib/components/kb-badge/kb-badge';
import {useBadges} from '@users/_lib/hooks/use-badge';
import BadgesModal from '@users/_lib/components/badges-modal/badges-modal';
import {useTranslations} from 'next-intl';
import {IGrantedUsersBadgesListProps} from '@users/_lib/models/granted-users.interface';
import UserListBadgeDescription from '@/app/[locale]/(core-adapter)/_lib/components/admin-users-list/user-card/user-list-badge-description';

const GrantedUsersBadgesList = ({
	title,
	data = [],
	modalTitle,
	noDataAvailableMessage,
	isClickable = false
}: IGrantedUsersBadgesListProps): ReactNode => {
	const t = useTranslations('granted_users');
	const {dataToDisplay, hasMore, getChipTitle, handleRedirectToRoleView} = useBadges({
		data
	});

	return (
		<Stack gap={4}>
			<Text fw={700} size="sm" c="misc.5">
				{title}
			</Text>
			{!data?.length ? (
				<KbBadge title={noDataAvailableMessage} type="warning" />
			) : (
				<Flex gap="xs" wrap={{base: 'wrap', md: 'nowrap'}}>
					{dataToDisplay.map((badgeItem) => (
						<KbBadge
							{...(isClickable &&
								!badgeItem?.fixed && {
									onClick: () => handleRedirectToRoleView(badgeItem)
								})}
							key={badgeItem?._id || badgeItem?.name}
							title={getChipTitle(badgeItem)}
							miw={{base: '100%', md: '25%'}}
							flex={hasMore ? {base: 'unset', md: 1} : 'unset'}
							type="primary"
							rightSection={badgeItem?.fixed && <UserListBadgeDescription badgeItem={badgeItem} />}
						/>
					))}
					{hasMore && modalTitle && (
						<BadgesModal
							title={modalTitle}
							data={data}
							t={t}
							isClickable={isClickable}
							w={{base: '100%', md: 'auto'}}
						/>
					)}
				</Flex>
			)}
		</Stack>
	);
};

export default GrantedUsersBadgesList;
