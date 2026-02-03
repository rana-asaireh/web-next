import React from 'react';
import {IconSchool} from '@tabler/icons-react';
import {ICareerFairEvents} from '@career/_lib/models/career-fair-events.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {ThemeIcon, Box, Flex, Text, Group} from '@mantine/core';
import {KbImage, KbTruncatedText} from '@bloovo/web-core/ui';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import useCareerFairEventsActions from '@career/_lib/hooks/career-fair-events-list/use-career-fair-events-actions';
import useCareerFairEventsCard from '@career/_lib/hooks/career-fair-events-list/use-career-fair-events-card';
import {useTranslations} from 'next-intl';
import CareerFairEventsCardExtraActions from './career-fair-events-card-actions';

export const CareerFairEventsCard = ({careerFairEvents}: {careerFairEvents: ICareerFairEvents}): React.ReactElement => {
	const t = useTranslations('career_fair_events');
	const {deleted, job_title} = careerFairEvents;
	const {imageSrc, careerFairEventsCardSchema, requiredPermissions} = useCareerFairEventsCard({careerFairEvents});
	const {onClickDeleteButton, onClickEditButton} = useCareerFairEventsActions();

	return (
		<KbListPrimaryCard>
			<Flex align="flex-start" gap="sm">
				{imageSrc && (
					<Box w={123}>
						<KbImage
							schema={{
								src: imageSrc,
								width: 123,
								height: 123,
								fit: 'cover',
								withBorder: true,
								radius: 'md'
							}}
						/>
					</Box>
				)}
				{!imageSrc && (
					<Box bdrs={'md'} bd="1px solid misc.8" w={123} h={123} p={8}>
						<Group
							justify="center"
							w={'100%'}
							h={'100%'}
							bdrs={'md'}
							bg="var(--mantine-color-primary-light)"
						>
							<ThemeIcon color={'var(--mantine-color-primary-filled)'} size={60} variant="subtle">
								<IconSchool stroke={2} size={60} />
							</ThemeIcon>
						</Group>
					</Box>
				)}
				<Flex gap={0} direction="column" flex={1} miw={0}>
					<KbTruncatedText
						tooltipText={job_title}
						textSchema={{
							fw: 500,
							c: LAYOUT_COLORS.HEADING,
							size: 'sm',
							lineClamp: 1
						}}
					>
						{job_title}
					</KbTruncatedText>
					{careerFairEventsCardSchema.map(({title, value}: {title: string; value: string}) => (
						<Text key={value} c={LAYOUT_COLORS.SUB_HEADING} size="sm">
							{title && (
								<Text key={value} component="span" me="xs">
									{title}:
								</Text>
							)}
							{value}
						</Text>
					))}
				</Flex>
				<Flex>
					<KbListSecondaryCardActions
						requiredPermissions={requiredPermissions}
						t={t}
						item={{
							...careerFairEvents,
							name: careerFairEvents.job_title,
							canDeleted: !deleted,
							canRestore: !!deleted,
							translations: {},
							type: ''
						}}
						onClickDeleteButton={onClickDeleteButton}
						onClickEditButton={onClickEditButton}
						extraActions={<CareerFairEventsCardExtraActions />}
					/>
				</Flex>
			</Flex>
		</KbListPrimaryCard>
	);
};
