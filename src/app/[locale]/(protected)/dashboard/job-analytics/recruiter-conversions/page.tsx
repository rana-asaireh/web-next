import React, {ReactNode, use} from 'react';
import DashboardRecruiterConversionsWrapper from '@dashboard/_lib/components/dashboard-recruiter-conversions-wrapper/dashboard-recruiter-conversions-wrapper';
import {Box, Stack} from '@mantine/core';
import DashboardTabs from '@dashboard/_lib/components/dashboard-tabs/dashboard-tabs';

const RecruiterConversionsPage = (props: {searchParams: Promise<Record<string, string | string[]>>}): ReactNode => {
	const searchParams = use(props.searchParams);

	return (
		<Stack>
			<DashboardTabs />
			<Box mt="xl">
				<DashboardRecruiterConversionsWrapper searchParams={searchParams} />
			</Box>
		</Stack>
	);
};

export default RecruiterConversionsPage;
