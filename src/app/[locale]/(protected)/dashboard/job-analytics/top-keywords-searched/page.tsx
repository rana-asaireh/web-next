import React, {ReactNode, use} from 'react';
import TopKeywordsSearchWrapper from '@dashboard/_lib/components/top-keywords-search-wrapper/top-keywords-search-wrapper';
import {Box, Stack} from '@mantine/core';
import DashboardTabs from '@dashboard/_lib/components/dashboard-tabs/dashboard-tabs';

const TopKeywordsSearchPage = (props: {searchParams: Promise<Record<string, string | string[]>>}): ReactNode => {
	const searchParams = use(props.searchParams);

	return (
		<Stack>
			<DashboardTabs />
			<Box mt="xl">
				<TopKeywordsSearchWrapper searchParams={searchParams} />
			</Box>
		</Stack>
	);
};

export default TopKeywordsSearchPage;
