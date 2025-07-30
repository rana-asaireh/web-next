'use client';

import React, {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import DashboardIconInfoCard from '@dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {IconSearch} from '@tabler/icons-react';
import {Card, Flex, Grid, GridCol, Skeleton} from '@mantine/core';
import {getTopSearchPrimaryInputSchema} from '@dashboard/_lib/utils/top-keywords-search-schema';
import useTopKeywordsSearchWrapper from './hooks/use-top-keywords-search-wrapper';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {TopSearchWrapper, KbNoResultWrapper} from '@bloovo/web-core/ui';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';

const TopKeywordsSearchWrapper = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): ReactNode => {
	const t = useTranslations('dashboard');
	const {
		topKeywordsData,
		isLoadingTopKeywords,
		topKeywordsParams,
		pages,
		page,
		dashboardPage,
		topKeywordsPage
	} = useTopKeywordsSearchWrapper({
		searchParams
	});

	const topKeywordsSearchBuckets = topKeywordsData?.topKeyword?.buckets || [];

	return (
		<>
			<TopSearchWrapper>
				<Grid justify="space-between" align="center">
					<GridCol span={{sm: 6, lg: 3}}>
						<KbBack
							title={t('candidate_search')}
							route={dashboardPage}
						/>
					</GridCol>

					<GridCol span={{sm: 6, lg: 9}}>
						<Flex justify="flex-end" gap="sm">
							<KbTopSearchPrimaryInput
								resetConfig={{
									canReset: false,
									redirectionPath: topKeywordsPage
								}}
								schema={getTopSearchPrimaryInputSchema({t})}
							/>
						</Flex>
					</GridCol>
				</Grid>
			</TopSearchWrapper>
			<Grid>
				{!isLoadingTopKeywords &&
					topKeywordsSearchBuckets?.map(({key, doc_count}, index) => (
						<GridCol
							span={{md: 6, lg: 4, xl: 3}}
							key={`${key}${index}`}
						>
							<Card>
								<DashboardIconInfoCard
									key={`${key}${index}`}
									Icon={IconSearch}
									value={doc_count}
									title={key}
									iconSize="md"
									themeIconSize="xl"
								></DashboardIconInfoCard>
							</Card>
						</GridCol>
					))}

				{isLoadingTopKeywords &&
					[...Array(12)].map((skeleton, index) => {
						return (
							<GridCol
								span={{md: 6, lg: 4, xl: 3}}
								key={`${skeleton}-${index}`}
							>
								<Skeleton w="100%" h={80} />
							</GridCol>
						);
					})}

				{!isLoadingTopKeywords && !topKeywordsSearchBuckets?.length && (
					<GridCol h="70vh">
						<KbNoResultWrapper />
					</GridCol>
				)}
			</Grid>
			{!!pages && (
				<Flex justify="flex-end" mt="lg">
					<KbPagination
						page={page}
						pages={pages}
						queryString={topKeywordsParams.toString()}
					/>
				</Flex>
			)}
		</>
	);
};
export default TopKeywordsSearchWrapper;
