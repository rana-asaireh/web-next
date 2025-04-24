'use client';

import React, {use} from 'react';
import {Box, Flex, Grid, GridCol, Title} from '@mantine/core';
import EmployeesHeader from '@settings/_lib/components/employees/employees-header/employees-header';
import {useTranslations} from 'next-intl';
import {getEmployeesFilterSchema} from '@settings/_lib/utils/employees-search-schema';
import EmployeesList from '@settings/_lib/components/employees/employees-list/employees-list';
import {EMPLOYEES_APIS} from '@users/_lib/constants/apis';
import {convertSearchParamsToQueryString} from '@/core/utils/general';
import {IEmployees} from '@users/_lib/models/employee.interface';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import EmployeeListLoading from '@users/_lib/components/employer/employee/employee-list-loading';
import JbNoResultWrapper from '@/core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import PrimaryFilterCardWrapper from '@/core/ui/components/jb-primary-filter/primary-filter-card-wrapper';
import TopSearchPrimaryInput from '@/core/ui/components/jb-top-shared-bar/top-search-primary-input';

const Employees = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const searchParams = use(props.searchParams);
	const t = useTranslations('employees');
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading} = useJbFetch<IEmployees>({
		url: `${EMPLOYEES_APIS.GET_EMPLOYEES_LIST}${queryString}`
	});

	return (
		<Grid>
			<GridCol>
				<Flex justify="space-between" align="center">
					<Title order={3}>{t('employees')}</Title>
					<EmployeesHeader queryString={queryString} />
				</Flex>
			</GridCol>
			<GridCol span={{xs: 5, lg: 3}} pe={0}>
				<PrimaryFilterCardWrapper
					filterSchema={getEmployeesFilterSchema()}
					searchParams={searchParams}
					apiLink={EMPLOYEES_APIS.GET_EMPLOYEES_LIST}
				/>
			</GridCol>
			<GridCol span={{xs: 7, lg: 9}} ps={0}>
				<Box px="sm">
					<TopSearchPrimaryInput
						resetConfig={{
							keysToRevalidate: [
								EMPLOYEES_APIS.GET_EMPLOYEES_LIST
							],
							resetAdvanceFilter: true,
							canReset: true
						}}
					/>
				</Box>
				<Box ps="sm">
					<EmployeesList searchParams={searchParams} />
				</Box>
				<>
					{isLoading && <EmployeeListLoading />}
					{!data?.docs?.length && !isLoading && (
						<Box ps="sm" h={{xs: '70vh'}}>
							<JbNoResultWrapper />
						</Box>
					)}
				</>
			</GridCol>
		</Grid>
	);
};

export default Employees;
