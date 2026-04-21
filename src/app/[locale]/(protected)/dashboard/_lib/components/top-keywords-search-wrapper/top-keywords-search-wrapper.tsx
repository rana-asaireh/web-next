'use client';

import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import DashboardIconInfoCard from '@dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {IconChevronRight, IconSearch} from '@tabler/icons-react';
import {SimpleGrid, Breadcrumbs, Anchor, Text, Stack} from '@mantine/core';
import Link from 'next/link';
import useTopKeywordsSearchWrapper from '@dashboard/_lib/hooks/use-top-keywords-search-wrapper';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const TopKeywordsSearchWrapper = ({searchParams}: {searchParams: Record<string, string | string[]>}): ReactNode => {
	const t = useTranslations('dashboard');
	const {topKeywordsData, isLoadingTopKeywords, page, topKeywordsPage, dashboardPage, pages} =
		useTopKeywordsSearchWrapper({
			searchParams
		});

	const commonKeywords = topKeywordsData?.search?.common_keywords;
	const topKeywordsSearchBuckets = commonKeywords?.docs || [];

	return (
		<Stack>
			<Breadcrumbs
				separator={<IconChevronRight fontSize={24} color="var(--mantine-color-secondary-text)" />}
				separatorMargin="0"
			>
				<Anchor component={Link} href={dashboardPage} c="secondary" tt="uppercase">
					{t('dashboard')}
				</Anchor>
				<Anchor component={Link} href={dashboardPage} c="secondary" tt="uppercase">
					{t('applicants_analysis')}
				</Anchor>
				<Text c="primary" tt="uppercase">
					{t('top_keywords_searched')}
				</Text>
			</Breadcrumbs>

			<KbPrimaryListLayout
				headerSecondaryChildren={null}
				page={page}
				pages={pages}
				isLoading={isLoadingTopKeywords}
				totalDocs={commonKeywords?.totalDocs || 0}
				span={{md: 6, lg: 4, xl: 3}}
				numberOfCards={12}
				searchResetConfig={{
					canReset: true,
					redirectionPath: topKeywordsPage
				}}
			>
				<SimpleGrid cols={{base: 1, sm: 2, lg: 3}}>
					{topKeywordsSearchBuckets?.map(({_id, count}, index) => (
						<KbListPrimaryCard key={index}>
							<DashboardIconInfoCard
								Icon={IconSearch}
								value={count.toString()}
								title={_id}
								iconSize="md"
							/>
						</KbListPrimaryCard>
					))}
				</SimpleGrid>
			</KbPrimaryListLayout>
		</Stack>
	);
};

export default TopKeywordsSearchWrapper;
