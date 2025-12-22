import React, {ReactNode} from 'react';
import {Box, Flex, Stack, Text} from '@mantine/core';
import {IUsersListBadgesSectionProps} from '@users/_lib/models/admin-users-list.interface';
import {KbBadge} from '@core-adapter/_lib/components/kb-badge/kb-badge';
import {useBadges} from '@users/_lib/hooks/use-badge';
import BadgesModal from '@users/_lib/components/badges-modal/badges-modal';
import {useTranslations} from 'next-intl';
import KbInfoTooltip from '@core-adapter/_lib/components/kb-info-tooltip/kb-info-tooltip';
import {useDisclosure} from '@mantine/hooks';
import UsersListBadgeDescriptionModal from './users-list-badge-description-modal';
import {getDataTranslation} from '@bloovo/web-core/utils';
import {useLocale} from 'next-intl';
import {ITranslatedEntity, TranslationDetails} from '@bloovo/web-core/ui';

const UsersListBadgesSection = ({
	title,
	data,
	modalTitle,
	noDataAvailableMessage,
	isClickable = false
}: IUsersListBadgesSectionProps): ReactNode => {
	const locale = useLocale();
	const t = useTranslations('users_list');
	const [opened, {open: openModal, close: closeModal}] = useDisclosure(false);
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
							>
								<Flex justify="space-between" align="center">
									<Text c="primary" size="sm">
										{getChipTitle(badgeItem)}
									</Text>
									<Flex>
										{badgeItem.fixed && (
											<>
												<KbInfoTooltip onClick={openModal} />
												<UsersListBadgeDescriptionModal
													description={getDataTranslation({
														field: badgeItem as ITranslatedEntity,
														locale,
														defaultValue: '',
														translationName: 'description' as keyof TranslationDetails
													})}
													opened={opened}
													openModal={openModal}
													closeModal={closeModal}
												/>
											</>
										)}
									</Flex>
								</Flex>
							</KbBadge>
						))}
						{hasMore && <BadgesModal title={modalTitle} data={data} t={t} isClickable={isClickable} />}
					</Flex>
				)}
			</Box>
		</Stack>
	);
};

export default UsersListBadgesSection;
