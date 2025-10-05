import React, {ReactNode} from 'react';
import {Box, Divider, Group, Skeleton, Stack, Text} from '@mantine/core';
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
import {
	KbButton,
	KbNoResultWrapper,
	KbStatisticCard
} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const DashboardTopKeyWordsSearch = (): ReactNode => {
	const searchParams = useSearchParams();
	const queryString = new URLSearchParams([
		...Array.from(searchParams?.entries()),
		['category', 'candidate-search']
	])?.toString();
	const t = useTranslations('dashboard');
	const {data, isLoading} = useKbFetch<IDashboardTopKeywordsSearch>({
		url: `${API_LINKS.CANDIDATE_SEARCH}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});
	const router = useRouter();

	const topKeywordsSearchBuckets = data?.topKeyword?.buckets;
	const topKeywordsSearchBucketsLength = topKeywordsSearchBuckets?.length;
	const canShowMoreButton = Number(topKeywordsSearchBucketsLength) > 2;

	const {userLightData} = useCurrentUserContext();
	const topKeywordsSearchPage = DASHBOARD_ROUTES.TOP_KEYWORDS_SEARCH(
		userLightData?.type
	);

	return (
		<>
			<Divider mx="-md" />
			<Box py="md">
				<KbStatisticCard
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
					<KbButton
						schema={{
							label: t('more'),
							variant: 'default',
							fullWidth: false
						}}
						onClick={() => router.push(topKeywordsSearchPage)}
					/>
				)}
				{isLoading && <Skeleton w={60} h={40} />}
			</Group>

			<Divider mx="-md" />
			<Stack gap="sm" py="md">
				{!isLoading &&
					topKeywordsSearchBuckets
						?.slice(0, 2)
						?.map(
							({
								key,
								doc_count
							}: {
								key: string;
								doc_count: string;
							}) => (
								<DashboardIconInfoCard
									key={`${doc_count}${key}`}
									Icon={IconSearch}
									value={doc_count}
									title={key}
								></DashboardIconInfoCard>
							)
						)}
				{!isLoading && !topKeywordsSearchBucketsLength && (
					<KbNoResultWrapper />
				)}
				{isLoading &&
					[...Array(2)]?.map((key, index) => (
						<DashboardIconInfoCard
							key={`${index}${key}`}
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
