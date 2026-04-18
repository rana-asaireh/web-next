'use client';

import React from 'react';
import {CardSection, Divider, Flex, Group, Skeleton, Stack, Text, Box, ScrollArea} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useRouter} from 'next/navigation';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import {useDashboardRecruitmentConversions} from '../../hooks/use-dashboard-recruitment-conversions';
import {KbButton, KbInputsRenderer, KbNoResult} from '@bloovo/web-core/ui';
import DashboardRecruiterGradientBar from './dashboard-recruiter-gradient-bar';
import DashboardRecruiterHighlightCard from './dashboard-recruiter-highlight-card';
import {
	getRecruitmentConversionsRecruiterSchema,
	getRecruitmentConversionsJobSchema
} from '@dashboard/_lib/utils/dashboard-recruitment-conversions-schema';

const DashboardRecruitmentConversions = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const router = useRouter();
	const {data, isLoading, locale, handleCompare, morePageUrl} = useDashboardRecruitmentConversions();
	const docs = data?.records?.docs ?? [];
	const fastest = data?.min;
	const slowest = data?.max;
	const recruiterSchema = getRecruitmentConversionsRecruiterSchema({t});
	const jobSchema = getRecruitmentConversionsJobSchema({t, locale});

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
						onClick={() => router.push(morePageUrl)}
					/>
				</Group>
			}
		>
			<CardSection inheritPadding py="md">
				<Flex gap="md" align="stretch" direction={{base: 'column', lg: 'row'}}>
					<Stack gap="lg" w={{base: '100%', lg: 350}} miw={{base: 'unset', lg: 350}}>
						<Box>
							<KbInputsRenderer inputSchema={recruiterSchema} />
						</Box>
						<Box>
							<KbInputsRenderer inputSchema={jobSchema} />
						</Box>
						<Box>
							<KbButton
								schema={{
									label: t('compare'),
									variant: 'filled',
									size: 'md',
									fullWidth: false
								}}
								onClick={handleCompare}
							/>
						</Box>
					</Stack>

					<Divider orientation="vertical" visibleFrom="lg" my={`calc(var(--mantine-spacing-md) * -1)`} />
					<Divider orientation="horizontal" hiddenFrom="lg" />

					<Box flex={1} style={{minWidth: 0}}>
						{isLoading && (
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
						)}
						{!isLoading && !docs.length && <KbNoResult label={t('no_results_found')} />}
						{!isLoading && !!docs.length && (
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
						)}
					</Box>

					<Stack
						gap="md"
						w={{base: '100%', lg: 300}}
						miw={{base: 'unset', lg: 300}}
						style={{alignSelf: 'stretch'}}
					>
						{isLoading && (
							<>
								<Skeleton h={100} radius="md" />
								<Skeleton h={100} radius="md" />
							</>
						)}
						{!isLoading && fastest?.full_name && (
							<DashboardRecruiterHighlightCard
								name={fastest.full_name}
								label={t('fastest_recruiter')}
								bg="green.0"
							/>
						)}
						{!isLoading && slowest?.full_name && (
							<DashboardRecruiterHighlightCard
								name={slowest.full_name}
								label={t('slowest_recruiter')}
								bg="red.0"
							/>
						)}
					</Stack>
				</Flex>
			</CardSection>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardRecruitmentConversions;
