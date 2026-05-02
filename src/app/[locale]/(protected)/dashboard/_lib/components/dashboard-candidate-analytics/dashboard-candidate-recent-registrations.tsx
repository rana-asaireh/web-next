import React, {useRef} from 'react';
import {Box, Grid, Group, ScrollArea, Skeleton, Stack, Text, Loader} from '@mantine/core';
import {useTranslations, useLocale} from 'next-intl';
import {KbButton, KbInputsRenderer, KbNoResult} from '@bloovo/web-core/ui';
import {useScroll} from '@bloovo/web-core/hooks';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper';
import {useDashboardCandidateAnalyticsRecentRegistrations} from '@dashboard/_lib/hooks/use-dashboard-candidate-analytics-recent-registrations';
import {useDashboardCandidateExport} from '@dashboard/_lib/hooks/use-dashboard-candidate-export';
import {
	getRecentRegistrationsExportButtonSchema,
	getRecentRegistrationsFilterSchema
} from '@dashboard/_lib/utils/dashboard-candidate-recent-registrations-schema';
import DashboardCandidateRecentRegistrationUserCard from './dashboard-candidate-recent-registration-user-card';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';

const DashboardCandidateRecentRegistrations = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const viewportRef = useRef<HTMLDivElement>(null);
	const {users, isLoading, isLoadingPaginatedData, hasNextPage, loadNextPage} =
		useDashboardCandidateAnalyticsRecentRegistrations();
	const {exportCandidateData, loading: exportLoading} = useDashboardCandidateExport();
	const {onBottomScroll} = useScroll({
		ref: viewportRef,
		callback: loadNextPage,
		isLoading: isLoadingPaginatedData
	});

	return (
		<DashboardPrimarySectionCardWrapper
			headerChildren={
				<Stack gap="sm" w="100%">
					<Text size="md" fw="700" c="dark.9">
						{t('recent_registrations')}
					</Text>
					<Group align="center" gap="sm" wrap="wrap" flex={1}>
						{getRecentRegistrationsFilterSchema({t, locale}).map(({name, ...schema}) => (
							<Box key={name} w={{base: '100%', sm: 170}}>
								<KbInputsRenderer inputSchema={{name, ...schema}} />
							</Box>
						))}
						<KbButton
							onClick={() => exportCandidateData('recent_registrations')}
							schema={{
								...getRecentRegistrationsExportButtonSchema({t}),
								loading: exportLoading
							}}
						/>
					</Group>
				</Stack>
			}
		>
			<Box py="md">
				{isLoading && users.length === 0 ? (
					<Grid gutter="md">
						{[...Array(6)].map((_, skeletonIndex) => (
							<Grid.Col key={skeletonIndex} span={{base: 12, md: 6}}>
								<Group gap="sm" wrap="nowrap">
									<Skeleton h={45} w={45} radius="xl" />
									<Stack gap={4} flex={1}>
										<Skeleton h={14} w="70%" radius="xs" />
										<Skeleton h={12} w="50%" radius="xs" />
									</Stack>
								</Group>
							</Grid.Col>
						))}
					</Grid>
				) : users.length === 0 ? (
					<KbNoResult label={t('no_available_data')} />
				) : (
					<ScrollArea
						h={400}
						offsetScrollbars
						scrollbarSize={6}
						viewportRef={viewportRef}
						onScrollPositionChange={onBottomScroll}
					>
						<Grid gutter="sm">
							{users.map((user, index) => (
								<Grid.Col
									key={index}
									span={{base: 12, md: 6}}
									py="md"
									style={{borderBottom: '1px solid var(--mantine-border-light)'}}
								>
									<DashboardCandidateRecentRegistrationUserCard user={user} langKey={locale} />
								</Grid.Col>
							))}
						</Grid>

						{(isLoadingPaginatedData || (hasNextPage && isLoading)) && (
							<Group justify="center" mt="md" py="sm">
								<Loader size="sm" />
							</Group>
						)}
					</ScrollArea>
				)}
			</Box>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardCandidateRecentRegistrations;
