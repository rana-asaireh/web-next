import React, {ReactNode} from 'react';
import {Box, Flex, Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbBadge} from '@core-adapter/_lib/components/kb-badge/kb-badge';
import {useBadges} from '@users/_lib/hooks/use-badge';
import BadgesModal from '@users/_lib/components/badges-modal/badges-modal';
import {useTranslations} from 'next-intl';
import {IRole} from '@users/_lib/models/user-data.interface';

interface IGrantedUsersBadgesListProps {
	title: string;
	data?: IRole[];
	modalTitle?: string;
	noDataAvailableMessage?: string;
	isClickable?: boolean;
}

const GrantedUsersBadgesList = ({
	title,
	data,
	modalTitle,
	noDataAvailableMessage,
	isClickable = false
}: IGrantedUsersBadgesListProps): ReactNode => {
	const t = useTranslations('granted-users');
	const {dataToDisplay, hasMore, getChipTitle, handleRedirectToRoleView} =
		useBadges({
			data: data || []
		});

	return (
		<Stack gap={4}>
			<Text fw={700} size="sm" c={LAYOUT_COLORS.HEADING}>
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
									isClickable &&
									!badgeItem?.fixed &&
									handleRedirectToRoleView
										? () =>
											handleRedirectToRoleView(
												badgeItem
											)
										: undefined
								}
								key={badgeItem?._id}
								title={getChipTitle(badgeItem)}
								miw={{base: '100%', md: '25%'}}
								flex={
									hasMore ? {base: 'unset', md: 1} : undefined
								}
								type="primary"
							/>
						))}
						{hasMore && modalTitle && (
							<BadgesModal
								title={modalTitle}
								data={data || []}
								t={t}
								isClickable={isClickable}
								w={{base: '100%', md: 'auto'}}
							/>
						)}
					</Flex>
				)}
			</Box>
		</Stack>
	);
};

export default GrantedUsersBadgesList;
