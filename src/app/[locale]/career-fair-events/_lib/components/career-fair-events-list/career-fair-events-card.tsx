import React from 'react';
import {IconSchool} from '@tabler/icons-react';
import {ICareerFairEventsCard} from '@career/_lib/models/career-fair-events.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {ThemeIcon, Box, Flex, Text, Group, Card, Stack} from '@mantine/core';
import {IKbListCardItem, KbImage, KbTruncatedText} from '@bloovo/web-core/ui';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import useCareerFairEventActions from '@career/_lib/hooks/career-fair-events-list/use-career-fair-event-actions';
import useCareerFairEventCard from '@career/_lib/hooks/career-fair-events-list/use-career-fair-event-card';
import {useTranslations} from 'next-intl';
import CareerFairEventsCardExtraActions from './career-fair-events-card-actions';
import {ActionType} from '@core-adapter/_lib/model/form.type';

export const CareerFairEventsCard = ({
	careerFairEvent,
	handleShareLinkClick,
	handleQrCodeClick,
	canViewDetails = true,
	showDeleteButton = true
}: ICareerFairEventsCard): React.ReactElement => {
	const t = useTranslations('career_fair_events');
	const {deleted, job_title} = careerFairEvent;
	const {imageSrc, careerFairEventCardSchema, requiredPermissions} = useCareerFairEventCard({careerFairEvent});
	const {onClickDeleteButton, onClickEditButton} = useCareerFairEventActions();

	const handleDeleteOrRestore = async ({item, actionType}: {item: IKbListCardItem; actionType: string}) => {
		await onClickDeleteButton({
			item,
			actionType: actionType as ActionType
		});
	};

	return (
		<KbListPrimaryCard>
			<Flex align="flex-start" gap="md">
				{imageSrc ? (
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
				) : (
					<Card withBorder={true} w={123} h={123} p={8}>
						<Group justify="center" w="100%" h="100%" bdrs="md" bg="var(--mantine-color-primary-light)">
							<ThemeIcon color="var(--mantine-color-primary-filled)" size={60} variant="subtle">
								<IconSchool stroke={2} size={60} />
							</ThemeIcon>
						</Group>
					</Card>
				)}
				<Stack gap={0} flex={1} miw={0}>
					<KbTruncatedText
						tooltipText={job_title}
						textSchema={{
							fw: 500,
							c: LAYOUT_COLORS.HEADING,
							size: 'sm'
						}}
					>
						{job_title}
					</KbTruncatedText>
					{careerFairEventCardSchema.map(
						({
							title,
							value,
							withTruncated = false
						}: {
							title: string;
							value: string;
							withTruncated?: boolean;
						}) => (
							<Flex direction="row" key={value}>
								<KbTruncatedText
									tooltipText={withTruncated ? value : undefined}
									textSchema={{
										size: 'sm',
										c: LAYOUT_COLORS.SUB_HEADING
									}}
								>
									{title && (
										<Text me="xs" component="span">
											{title}:
										</Text>
									)}
									{value}
								</KbTruncatedText>
							</Flex>
						)
					)}
				</Stack>
				<Flex>
					<KbListSecondaryCardActions
						requiredPermissions={requiredPermissions}
						t={t}
						item={{
							...careerFairEvent,
							name: careerFairEvent.job_title,
							canDeleted: !deleted && showDeleteButton,
							canRestore: !!deleted && showDeleteButton
						}}
						itemTitle={careerFairEvent.job_title}
						onClickDeleteButton={handleDeleteOrRestore}
						onClickEditButton={onClickEditButton}
						extraActions={
							<CareerFairEventsCardExtraActions
								canViewDetails={canViewDetails}
								careerFairEvent={careerFairEvent}
								handleShareLinkClick={handleShareLinkClick}
								handleQrCodeClick={handleQrCodeClick}
							/>
						}
					/>
				</Flex>
			</Flex>
		</KbListPrimaryCard>
	);
};
