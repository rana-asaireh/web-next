'use client';

import React, {ReactNode, use} from 'react';
import {useTranslations} from 'next-intl';
import {API_LINKS} from '@locale/dashboard/_lib/constants/api';
import DashboardIconInfoCard from '@locale/dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {IconSearch} from '@tabler/icons-react';
import useJbFetch from '@hooks/use-jb-fetch';
import {IDashboardTopKeywordsSearch} from '@locale/dashboard/_lib/models/dsahboard-top-keywords-search.interface';
import {Card, Flex, Grid, GridCol, Skeleton} from '@mantine/core';
import TopSearchPrimaryInput from '@core/ui/components/jb-top-shared-bar/top-search-primary-input';
import TopSearchWrapper from '@core/ui/components/jb-top-shared-bar/top-search-wrapper';
import {getTopSearchPrimaryInputSchema} from '@locale/dashboard/_lib/utils/top-keywords-search-schema';
import JbBack from '@core/ui/components/jb-back/jb-back';
import {DASHBOARD_ROUTES} from '@locale/dashboard/_lib/constants/constants';
import JbPagination from '@core/ui/components/jb-pagination/jb-pagination';
import JbNoResultWrapper from '@core/ui/components/jb-no-result-found/jb-no-result-wrapper';

const Page = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	const searchParams = use(props.searchParams);
	const t = useTranslations('dashboard');
	const page = Number(searchParams.page);
	const queryParams = {
		category: 'candidate-search',
		limit: '12',
		page: '1',
		...searchParams
	};
	const params = new URLSearchParams(queryParams);
	const {data, isLoading} = useJbFetch<IDashboardTopKeywordsSearch>({
		url: `${API_LINKS.CANDIDATE_SEARCH}?${params.toString()}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});
	const pages = Math.ceil((data?.totalDocs?.value || 0) / 12);

	return (
		<>
			<TopSearchWrapper>
				<Grid justify="space-between" align="center">
					<GridCol span={{sm: 6, lg: 3}}>
						<JbBack
							title={t('candidate_search')}
							route={DASHBOARD_ROUTES.DASHBOARD}
						/>
					</GridCol>

					<GridCol span={{sm: 6, lg: 9}}>
						<Flex justify="flex-end" gap="sm">
							<TopSearchPrimaryInput
								resetConfig={{
									canReset: false,
									redirectionPath:
										DASHBOARD_ROUTES.TOP_KEYWORDS_SEARCH
								}}
								schema={getTopSearchPrimaryInputSchema({t})}
							/>
						</Flex>
					</GridCol>
				</Grid>
			</TopSearchWrapper>
			<Grid>
				{!isLoading &&
					data?.topKeyword?.buckets?.map(({key, doc_count}) => (
						<GridCol span={{md: 6, lg: 4, xl: 3}} key={key}>
							<Card>
								<DashboardIconInfoCard
									key={key}
									Icon={IconSearch}
									value={doc_count}
									title={key}
									iconSize="md"
									themeIconSize="xl"
								></DashboardIconInfoCard>
							</Card>
						</GridCol>
					))}

				{isLoading &&
					[...Array(12)].map((skeleton) => {
						return (
							<GridCol
								span={{md: 6, lg: 4, xl: 3}}
								key={skeleton}
							>
								<Skeleton w="100%" h={80} />
							</GridCol>
						);
					})}

				{!isLoading && !data?.topKeyword?.buckets?.length && (
					<GridCol h={'70vh'}>
						<JbNoResultWrapper />
					</GridCol>
				)}
			</Grid>
			{!!pages && (
				<Flex justify="flex-end" mt="lg">
					<JbPagination
						page={page}
						pages={pages}
						queryString={params.toString()}
					/>
				</Flex>
			)}
		</>
	);
};

export default Page;
