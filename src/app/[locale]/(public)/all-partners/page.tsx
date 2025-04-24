'use client';

import {use} from 'react';

import {SETTINGS_EMPLOYERS} from '@settings/_lib/constants/api';
import {convertSearchParamsToQueryString} from '@/core/utils/general';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {Box, Flex, Grid, GridCol, Stack} from '@mantine/core';
import JbNoResultWrapper from '@/core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import PrimaryFilterCardWrapper from '@/core/ui/components/jb-primary-filter/primary-filter-card-wrapper';
import {getAllPartnersFilterSchema} from '@public-module/_lib/utils/all-partners-filter-schema';
import {useTranslations} from 'next-intl';
import AllPartnersHeader from '@public-module/_lib/components/all-partners/all-partners-header';
import AllPartnersList from '@public-module/_lib/components/all-partners/all-partners-list';
import JbPagination from '@/core/ui/components/jb-pagination/jb-pagination';
import {IBaseEmployers} from '@users/_lib/models/employer-profile.interface';
import AllPartnersLoading from '@public-module/_lib/components/all-partners/all-partners-loading';

const AllEmployersPage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const searchParams = use(props.searchParams);
	const t = useTranslations('landing-page');

	const updatedSearchParams = {
		...searchParams,
		limit: searchParams.limit || '20'
	};

	const queryString = convertSearchParamsToQueryString({
		searchParams: updatedSearchParams
	});
	const {data, isLoading} = useJbFetch<IBaseEmployers>({
		url: `${SETTINGS_EMPLOYERS.ALL_PARTNERS_LIST}${queryString}`
	});
	const employerDataDocs = data?.docs;

	return (
		<Grid>
			<GridCol span={{xs: 5, lg: 3}} h="auto">
				<PrimaryFilterCardWrapper
					filterSchema={getAllPartnersFilterSchema({t})}
					searchParams={searchParams}
					apiLink={SETTINGS_EMPLOYERS.ALL_PARTNERS_LIST}
				/>
			</GridCol>
			<GridCol span={{xs: 7, lg: 9}} h="100%">
				<Stack h="100%" gap="0">
					<AllPartnersHeader />
					{isLoading && <AllPartnersLoading />}
					{!!employerDataDocs?.length && (
						<AllPartnersList data={employerDataDocs} t={t} />
					)}
					{!!data?.pages && (
						<Flex justify="flex-end" mt="lg">
							<JbPagination
								page={data?.page}
								pages={data?.pages}
								queryString={queryString}
							/>
						</Flex>
					)}
				</Stack>
				{!isLoading && !employerDataDocs?.length && (
					<Box h={{xs: '100vh'}}>
						<JbNoResultWrapper />
					</Box>
				)}
			</GridCol>
		</Grid>
	);
};

export default AllEmployersPage;
