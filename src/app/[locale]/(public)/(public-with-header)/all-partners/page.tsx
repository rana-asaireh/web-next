'use client';

import {use} from 'react';
import {SETTINGS_EMPLOYERS} from '@settings/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {Box, Flex, Grid, GridCol, Stack} from '@mantine/core';
import {KbPrimaryFilterCardWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-primary-filter-card-wrapper';
import {getAllPartnersFilterSchema} from '@public-module/_lib/utils/all-partners-filter-schema';
import {useTranslations} from 'next-intl';
import AllPartnersHeader from '@public-module/_lib/components/all-partners/all-partners-header';
import AllPartnersList from '@public-module/_lib/components/all-partners/all-partners-list';
import {IBaseEmployers} from '@users/_lib/models/employer-profile.interface';
import AllPartnersLoading from '@public-module/_lib/components/all-partners/all-partners-loading';
import {KbNoResultWrapper} from '@bloovo/web-core/ui';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';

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
	const {data, isLoading} = useKbFetch<IBaseEmployers>({
		url: `${SETTINGS_EMPLOYERS.ALL_PARTNERS_LIST}${queryString}`
	});
	const employerDataDocs = data?.docs;

	return (
		<Grid>
			<GridCol span={{xs: 5, lg: 3}} h="auto">
				<KbPrimaryFilterCardWrapper
					filterSchema={getAllPartnersFilterSchema({t})}
					searchParamsUrl={searchParams}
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
							<KbPagination
								page={data?.page}
								pages={data?.pages}
								queryString={queryString}
							/>
						</Flex>
					)}
				</Stack>
				{!isLoading && !employerDataDocs?.length && (
					<Box h={{xs: '100vh'}}>
						<KbNoResultWrapper />
					</Box>
				)}
			</GridCol>
		</Grid>
	);
};

export default AllEmployersPage;
