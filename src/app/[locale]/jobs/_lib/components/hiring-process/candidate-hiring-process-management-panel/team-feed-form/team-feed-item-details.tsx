import {Badge, Group, Stack, Text} from '@mantine/core';
import React from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IFeed, ITeamFeedStage} from './models/team-feed';
import {getTeamFeedStage} from '@jobs/_lib/utils/hiring-process/team-feed';
import classes from './styles/team-feed.module.css';
import {formatDateTime} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import ReviewerNameTitle from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/reviewer-name-title';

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
			<ReviewerNameTitle
				primaryName={fullName}
				secondaryInfo={t(type?.toLowerCase())}
			/>
			<Badge
				mt="sm"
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
