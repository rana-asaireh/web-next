import {ReactNode} from 'react';
import {Box, Group, Skeleton, Stack, Text} from '@mantine/core';
import DashboardIconInfoCard from '@dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {IconSearch} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {useRouter} from 'next/navigation';
import {formatNumber} from '@bloovo/web-core/utils';
import {KbButton, KbNoResultWrapper, KbStatisticCard} from '@bloovo/web-core/ui';
import useDashboardTopKeywordsSearch from '@dashboard/_lib/hooks/use-dashboard-top-keywords-search';

const DashboardTopKeyWordsSearch = (): ReactNode => {
	const t = useTranslations('dashboard');
	const router = useRouter();
	const {topKeywordsData, isLoading, canShowMoreButton, topKeywordsSearchPage} = useDashboardTopKeywordsSearch();
	const {search} = topKeywordsData ?? {};
	const topKeywordsSearchBuckets = search?.common_keywords?.docs;

	return (
		<>
			<Box py="md">
				<KbStatisticCard
					label={t('no_of_searches_in_candidate_search')}
					value={formatNumber({value: search?.total_searches})}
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
				{!isLoading && !topKeywordsSearchBuckets?.length && <KbNoResultWrapper />}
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
