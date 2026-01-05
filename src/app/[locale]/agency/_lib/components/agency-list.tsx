'use client';

import React from 'react';
import {useSearchParams} from 'next/navigation';
import {SimpleGrid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {IAgency} from '@agency/_lib/models/agency.interface';
import useAgencyList from '@agency/_lib/hooks/use-agency-list';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {getAgencyListFilterSchema} from '@agency/_lib/utils/agency.schema';
import AgencyListHeader from './agency-list-header';
import AgencyListItem from './agency-list-item';
import AgencyListLoading from './agency-list-loading';

const AgencyList = (): React.ReactNode => {
	const t = useTranslations('agency');
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.set('page', '1');
	const queryString = params.toString();

	const {agencyList, isLoading, countryOptions, cityOptions} = useAgencyList({
		queryString
	});

	const {page, totalPages, totalDocs, docs: agencyDocs = []} = agencyList || {};

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<AgencyListHeader queryString={queryString} />}
			filterSchemaProps={{
				filterSchema: getAgencyListFilterSchema({t, countryOptions, cityOptions}),
				apiLink: AGENCY_APIS.GET_ALL
			}}
			page={page}
			pages={totalPages}
			isLoading={isLoading}
			totalDocs={totalDocs}
			numberOfRightActions={2}
			contentLoading={<AgencyListLoading />}
			searchResetConfig={{keysToRevalidate: [AGENCY_APIS.SEARCH({})]}}
		>
			{/* Render agencies list in 2-column grid */}
			<SimpleGrid mt="md" cols={{base: 1, sm: 2}} spacing="sm">
				{agencyDocs.map((agency: IAgency) => (
					<AgencyListItem key={agency._id} agency={agency} queryString={queryString} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default AgencyList;
