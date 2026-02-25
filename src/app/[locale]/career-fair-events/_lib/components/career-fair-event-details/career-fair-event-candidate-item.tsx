'use client';

import {Box, Flex, Group, Text, ThemeIcon} from '@mantine/core';
import React from 'react';
import {KbCardActionButton, KbImage, KbTruncatedText} from '@bloovo/web-core/ui';
import {JobSeeker} from '@career/_lib/models/candidate-search-list.interface';
import {IconEye, IconUserFilled} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useCareerFairEventCandidateItem} from '@career/_lib/hooks/career-fair-event-details/use-career-fair-event-candidate-item';
import {useTranslations} from 'next-intl';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const CareerFairEventCandidateItem: React.FC<{candidateData: JobSeeker}> = ({candidateData}) => {
	const t = useTranslations('career_fair_events');
	const {fullName, imageSrc, careerFaiAppliedCandidateSchema, viewCandidateProfile} =
		useCareerFairEventCandidateItem(candidateData);

	const renderActionButtons = () => (
		<>
			<KbCardActionButton icon={IconEye} color={LAYOUT_COLORS.BLACK} onClick={viewCandidateProfile} />
			<Text fw={'bold'} c={candidateData.completed ? 'success.5' : 'danger.5'}>
				{t(candidateData.completed ? 'completed' : 'not_completed')}
			</Text>
		</>
	);

	return (
		<KbListPrimaryCard>
			<Flex gap={'md'} align="flex-start" direction={{base: 'column', sm: 'row'}}>
				<Flex justify="space-between" direction="row" w={{base: '100%', sm: 'auto'}}>
					<Box w={{base: 75, sm: 162}} h={{base: 75, sm: 162}} pos="relative">
						{imageSrc ? (
							<KbImage
								schema={{
									padding: 'xs',
									src: imageSrc,
									fill: true,
									fit: 'contain',
									withBorder: true,
									radius: 'md',
									alt: fullName || 'candidate-image'
								}}
							/>
						) : (
							<Group bdrs="md" bd="1px solid misc.8" w="100%" h="100%" justify="center" align="center">
								<ThemeIcon color={'var(--mantine-color-primary-filled)'} size={60} variant="subtle">
									<IconUserFilled size={50} />
								</ThemeIcon>
							</Group>
						)}
					</Box>
					<Flex hiddenFrom="sm" direction="column" justify="center" align="flex-end" gap="sm">
						{renderActionButtons()}
					</Flex>
				</Flex>

				<Flex gap={0} direction="column" flex={1} miw={0}>
					<KbTruncatedText
						tooltipText={fullName}
						textSchema={{
							fw: 500,
							c: LAYOUT_COLORS.HEADING,
							size: 'sm',
							lineClamp: 1
						}}
					>
						{fullName}
					</KbTruncatedText>
					{careerFaiAppliedCandidateSchema.map(
						(
							{
								title,
								value,
								withTruncated = false
							}: {
								title: string;
								value: string;
								withTruncated?: boolean;
							},
							index: number
						) => (
							<Flex direction="row" key={`${title || value}-${index}`}>
								<KbTruncatedText
									tooltipText={withTruncated ? value : undefined}
									textSchema={{
										size: 'sm',
										c: LAYOUT_COLORS.SUB_HEADING,
										lineClamp: 1
									}}
								>
									{title && (
										<Text me="xs" fw="500" component="span">
											{title}:
										</Text>
									)}
									{value}
								</KbTruncatedText>
							</Flex>
						)
					)}
				</Flex>

				<Flex visibleFrom="sm" direction="column" justify="center" align="flex-end" gap="sm">
					{renderActionButtons()}
				</Flex>
			</Flex>
		</KbListPrimaryCard>
	);
};

export default CareerFairEventCandidateItem;
