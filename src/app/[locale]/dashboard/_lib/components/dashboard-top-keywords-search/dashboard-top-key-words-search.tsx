import React, {ReactNode} from 'react';
import {Box, Group, Skeleton, Stack, Text} from '@mantine/core';
import DashboardIconInfoCard from '@dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {IconSearch} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {IDashboardTopKeywordsSearch} from '@dashboard/_lib/models/dashboard-top-keywords-search.interface';
import {useRouter, useSearchParams} from 'next/navigation';
import {DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {useCurrentUserContext} from '@providers/current-user-provider';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {formatNumber} from '@bloovo/web-core/utils';
import {KbButton, KbNoResultWrapper, KbStatisticCard} from '@bloovo/web-core/ui';
import {excludeKeysFormSearchParams} from '@bloovo/web-core/utils';

const DashboardTopKeyWordsSearch = (): ReactNode => {
	const searchParams = useSearchParams();
	const searchParamsExcluded = excludeKeysFormSearchParams({
		searchParams,
		excludedKeys: [
			'timeFrame',
			'dateFrom',
			'dateTo',
			'yearly',
			'vacancy_analysis_type',
			'vacancy_analysis_year',
			'page',
			'category'
		]
	});

	const queryString = new URLSearchParams({
		...searchParamsExcluded,
		category: 'candidate-search'
	}).toString();
	const t = useTranslations('dashboard');
	const {data: topKeywordsData, isLoading} = useKbFetch<IDashboardTopKeywordsSearch>({
		url: `${API_LINKS.CANDIDATE_SEARCH}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});
	const router = useRouter();
	const topKeywordsSearchBuckets = topKeywordsData?.search?.common_keywords?.docs;
	const topKeywordsSearchBucketsLength = topKeywordsSearchBuckets?.length;
	const canShowMoreButton = Number(topKeywordsSearchBucketsLength) > 2;
	const {userLightData} = useCurrentUserContext();
	const topKeywordsSearchPage = DASHBOARD_ROUTES.TOP_KEYWORDS_SEARCH(userLightData?.type);

	return (
		<>
			<Box py="md">
				<KbStatisticCard
					label={t('no_of_searches_in_candidate_search')}
					value={formatNumber({value: topKeywordsData?.search?.total_searches})}
					isLoading={isLoading}
					bgInfoCard="primary.1"
					valueColor="dark.9"
				/>
			</Box>
			<Group justify="space-between" align="center">
				<Text py="md" fw="500" c="dark.9">
					{t('top_keywords_searched')}
				</Text>
				{!isLoading && canShowMoreButton && (
					<KbButton
						schema={{
							label: t('more'),
							variant: 'light',
							fullWidth: false
						}}
						onClick={() => router.push(topKeywordsSearchPage)}
					/>
				)}
				{isLoading && <Skeleton w={60} h={40} />}
			</Group>

			<Stack py="md">
				{!isLoading &&
					topKeywordsSearchBuckets
						?.slice(0, 2)
						?.map(({_id, count}: {_id: string; count: number}) => (
							<DashboardIconInfoCard
								key={`${count}${_id}`}
								Icon={IconSearch}
								value={count.toString()}
								title={_id}
								bgIcon="primary.1"
								colorIcon="primary"
							></DashboardIconInfoCard>
						))}
				{!isLoading && !topKeywordsSearchBucketsLength && <KbNoResultWrapper />}
				{isLoading &&
					[...Array(2)]?.map((key, index) => (
						<DashboardIconInfoCard
							key={`${index}${key}`}
							Icon={IconSearch}
							isLoading={isLoading}
							title={key}
							bgIcon="primary.1"
							colorIcon="primary"
						></DashboardIconInfoCard>
					))}
			</Stack>
		</>
	);
};

export default DashboardTopKeyWordsSearch;
