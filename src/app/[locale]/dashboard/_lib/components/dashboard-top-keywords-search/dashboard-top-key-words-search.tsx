import React, {ReactNode} from 'react';
import {Box, Divider, Group, Skeleton, Stack, Text} from '@mantine/core';
import JbStatisticCard from '@core/ui/components/jb-statistic-card/jb-statistic-card';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import JbButton from '@core/ui/components/jb-button/jb-button';
import DashboardIconInfoCard from '@locale/dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {IconSearch} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useJbFetch from '@hooks/use-jb-fetch';
import {API_LINKS} from '@locale/dashboard/_lib/constants/api';
import {IDashboardTopKeywordsSearch} from '@locale/dashboard/_lib/models/dsahboard-top-keywords-search.interface';
import {useRouter, useSearchParams} from 'next/navigation';
import {DASHBOARD_ROUTES} from '@locale/dashboard/_lib/constants/constants';
import JbNoResultWrapper from '@core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import {formatNumber} from '@/core/utils/general';

const DashboardTopKeyWordsSearch = (): ReactNode => {
	const searchParams = useSearchParams();
	const queryString = new URLSearchParams([
		...Array.from(searchParams?.entries()),
		['category', 'candidate-search']
	])?.toString();
	const t = useTranslations('dashboard');
	const {data, isLoading} = useJbFetch<IDashboardTopKeywordsSearch>({
		url: `${API_LINKS.CANDIDATE_SEARCH}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});
	const router = useRouter();

	const topKeywordsSearchBuckets = data?.topKeyword.buckets;
	const topKeywordsSearchBucketsLength = topKeywordsSearchBuckets?.length;

	const canShowMoreButton = Number(topKeywordsSearchBucketsLength) > 2;

	return (
		<>
			<Divider mx="-md" />
			<Box py="md">
				<JbStatisticCard
					label={t('no_of_searches_in_candidate_search')}
					value={formatNumber({value: data?.total?.value})}
					isLoading={isLoading}
				/>
			</Box>
			<Divider mx="-md" />
			<Group justify="space-between" align="center">
				<Text py="md" fw="bold" c={LAYOUT_COLORS.HEADING}>
					{t('top_keywords_searched')}
				</Text>
				{!isLoading && canShowMoreButton && (
					<JbButton
						schema={{
							label: t('more'),
							variant: 'default',
							fullWidth: false
						}}
						onClick={() =>
							router.push(DASHBOARD_ROUTES.TOP_KEYWORDS_SEARCH)
						}
					></JbButton>
				)}
				{isLoading && <Skeleton w={60} h={40} />}
			</Group>

			<Divider mx="-md" />
			<Stack gap="sm" py="md">
				{!isLoading &&
					topKeywordsSearchBuckets
						?.slice(0, 2)
						?.map(({key, doc_count}) => (
							<DashboardIconInfoCard
								key={key}
								Icon={IconSearch}
								value={doc_count}
								title={key}
							></DashboardIconInfoCard>
						))}
				{!isLoading && !topKeywordsSearchBucketsLength && (
					<JbNoResultWrapper />
				)}
				{isLoading &&
					[...Array(2)]?.map((key, index) => (
						<DashboardIconInfoCard
							key={index}
							Icon={IconSearch}
							isLoading={isLoading}
							title={key}
						></DashboardIconInfoCard>
					))}
			</Stack>
		</>
	);
};

export default DashboardTopKeyWordsSearch;
