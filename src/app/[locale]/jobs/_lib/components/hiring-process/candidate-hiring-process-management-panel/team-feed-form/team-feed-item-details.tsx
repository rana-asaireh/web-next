import {Badge, Group, Stack, Text, Title} from '@mantine/core';
import React from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {formatDateTime} from '@/core/utils/time';
import {LanguagesAbbreviations} from '@/core/models/translation.interface';
import {IFeed, ITeamFeedStage} from './models/team-feed';
import {getTeamFeedStage} from '@jobs/_lib/utils/hiring-process/team-feed';
import classes from './styles/team-feed.module.css';

const TeamFeedItemDetails = ({
	feed,
	stage
}: {
	feed: IFeed;
	stage: ITeamFeedStage;
}): React.ReactNode => {
	const t = useTranslations('process_log');
	const locale = useLocale();
	const {fullName, type} = feed?.createdBy || {};

	return (
		<Stack gap="0">
			<Text fz="sm" c={LAYOUT_COLORS.SUB_HEADING}>
				{formatDateTime({
					date: new Date(feed?.createdAt),
					locale: locale as LanguagesAbbreviations
				})}
			</Text>
			<Title order={6} fz={15} fw={600} mb="sm">
				{`${fullName} (${t(type?.toLowerCase())})`}
			</Title>
			<Badge
				classNames={{label: classes.feedbackLabel}}
				w="fit-content"
				h="fit-content"
				radius="sm"
				fs="italic"
				tt="none"
				bg="gray.1"
				py="sm"
			>
				<Text c={LAYOUT_COLORS.HEADING} fz="sm" px="sm">
					{feed?.feedback}
				</Text>
			</Badge>
			{stage && (
				<Group gap="sm" mt="sm">
					<Text fz="sm">{t('at_stage')}:</Text>
					<Text fz="sm" fw={600} c={LAYOUT_COLORS.HEADING}>
						{getTeamFeedStage({
							stage,
							locale: locale as LanguagesAbbreviations
						})}
					</Text>
				</Group>
			)}
		</Stack>
	);
};

export default TeamFeedItemDetails;
