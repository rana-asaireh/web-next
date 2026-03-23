'use client';

import React, {use} from 'react';
import {AgencyDetails} from '@agency/_lib/components/agency-details';
import {useSearchParams} from 'next/navigation';

const AgencyDetailsPage = (props: {params: Promise<{agencyId: string}>}): React.ReactElement => {
	const params = use(props.params);
	const id = params['agencyId'];
	const searchParams = useSearchParams();
	const searchParamsUrl = new URLSearchParams(searchParams);
	if (!searchParamsUrl.get('page')) searchParamsUrl.set('page', '1');
	const queryString = searchParamsUrl.toString();

	return <AgencyDetails agencyId={id} queryString={queryString} />;
};
export default AgencyDetailsPage;
