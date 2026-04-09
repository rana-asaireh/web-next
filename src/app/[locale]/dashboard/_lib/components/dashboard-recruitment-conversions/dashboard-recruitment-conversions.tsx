'use client';

import React from 'react';
import {CardSection, Divider, Flex, Group, MultiSelect, Skeleton, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import {useDashboardRecruitmentConversions} from './hooks/use-dashboard-recruitment-conversions';
import {KbButton, KbNoResult} from '@bloovo/web-core/ui';
import {ScrollArea, Box} from '@mantine/core';
import DashboardRecruiterGradientBar from './dashboard-recruiter-gradient-bar';
import DashboardRecruiterHighlightCard from './dashboard-recruiter-highlight-card';

const DashboardRecruitmentConversions = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {
		data,
		isLoading,
		locale,
		recruiterOptions,
		jobOptions,
		selectedRecruiters,
		selectedJobs,
		setSelectedRecruiters,
		setSelectedJobs,
		handleCompare
	} = useDashboardRecruitmentConversions();

	const docs = data?.records?.docs ?? [];
	const fastest = data?.min;
	const slowest = data?.max;

	const renderRecruiterList = () => {
		if (isLoading) {
			return (
				<Stack gap="md">
					{[...Array(3)].map((_, index) => (
						<Box key={index}>
							<Flex justify="space-between" mb={6}>
								<Skeleton h={14} w={120} />
								<Skeleton h={14} w={80} />
							</Flex>
							<Flex gap={2}>
								{[...Array(3)].map((_, segIndex) => (
									<Skeleton key={segIndex} flex={1} h={44} radius="sm" />
								))}
							</Flex>
						</Box>
					))}
				</Stack>
			);
		}
		if (!docs.length) return <KbNoResult label={t('no_results_found')} />;

		return (
			<ScrollArea.Autosize mah={400} offsetScrollbars scrollbarSize={6}>
				<Stack gap="md">
					{docs.map((item, index) => (
						<DashboardRecruiterGradientBar
							key={index}
							item={item}
							locale={locale}
							avgLabel={t('average_time_to_hire')}
						/>
					))}
				</Stack>
			</ScrollArea.Autosize>
		);
	};

	const renderHighlightCards = () => {
		if (isLoading) {
			return (
				<>
					<Skeleton h={100} radius="md" />
					<Skeleton h={100} radius="md" />
				</>
			);
		}

		return (
			<>
				{fastest?.full_name && (
					<DashboardRecruiterHighlightCard
						name={fastest.full_name}
						label={t('fastest_recruiter')}
						bg="green.0"
						textColor="green.8"
					/>
				)}
				{slowest?.full_name && (
					<DashboardRecruiterHighlightCard
						name={slowest.full_name}
						label={t('slowest_recruiter')}
						bg="red.0"
						textColor="red.8"
					/>
				)}
			</>
		);
	};

	return (
		<DashboardPrimarySectionCardWrapper
			headerChildren={
				<Group justify="space-between" align="center" wrap="nowrap">
					<Text size="md" fw="bold" c="dark.9">
						{t('recruitment_conversions')}
					</Text>
					<KbButton
						schema={{
							label: t('more'),
							variant: 'filled',
							size: 'sm',
							fullWidth: false
						}}
					/>
				</Group>
			}
		>
			<CardSection inheritPadding py="md">
				<Flex gap="md" align="stretch" direction={{base: 'column', lg: 'row'}}>
					<Stack gap="sm" w={{base: '100%', lg: 220}} miw={{base: 'unset', lg: 220}}>
						<Stack gap={4}>
							<Text size="sm" fw={500} c="dark.6">
								{t('recruiter')}
							</Text>
							<MultiSelect
								data={recruiterOptions}
								value={selectedRecruiters}
								onChange={setSelectedRecruiters}
								placeholder={t('select')}
								searchable
								clearable
								size="sm"
							/>
						</Stack>
						<Stack gap={4}>
							<Text size="sm" fw={500} c="dark.6">
								{t('job')}
							</Text>
							<MultiSelect
								data={jobOptions}
								value={selectedJobs}
								onChange={setSelectedJobs}
								placeholder={t('select')}
								searchable
								clearable
								size="sm"
							/>
						</Stack>
						<KbButton
							schema={{
								label: t('compare'),
								variant: 'filled',
								size: 'md',
								fullWidth: true
							}}
							onClick={() => handleCompare(selectedRecruiters, selectedJobs)}
						/>
					</Stack>

					<Divider orientation="vertical" visibleFrom="lg" />
					<Divider orientation="horizontal" hiddenFrom="lg" />

					<Box flex={1} style={{minWidth: 0}}>
						{renderRecruiterList()}
					</Box>

					<Divider orientation="vertical" visibleFrom="lg" />
					<Divider orientation="horizontal" hiddenFrom="lg" />

					<Stack gap="md" w={{base: '100%', lg: 200}} miw={{base: 'unset', lg: 200}}>
						{renderHighlightCards()}
					</Stack>
				</Flex>
			</CardSection>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardRecruitmentConversions;
