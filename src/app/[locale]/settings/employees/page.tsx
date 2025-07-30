'use client';

import React, {use} from 'react';
import {Box, Grid, GridCol, Stack} from '@mantine/core';
import EmployeesHeader from '@settings/_lib/components/employees/employees-header/employees-header';
import {getEmployeesFilterSchema} from '@settings/_lib/utils/employees-search-schema';
import EmployeesList from '@settings/_lib/components/employees/employees-list/employees-list';
import {EMPLOYEES_APIS} from '@users/_lib/constants/apis';
import {IEmployees} from '@users/_lib/models/employee.interface';
import EmployeeListLoading from '@users/_lib/components/employer/employee/employee-list-loading';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {KbNoResultWrapper} from '@bloovo/web-core/ui';
import {KbPrimaryFilterCardWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-primary-filter-card-wrapper';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

const Employees = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const searchParams = use(props.searchParams);
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading} = useKbFetch<IEmployees>({
		url: `${EMPLOYEES_APIS.GET_EMPLOYEES_LIST}${queryString}`
	});

	return (
		<Stack>
			<EmployeesHeader queryString={queryString} />
			<Grid>
				<GridCol span={{xs: 5, lg: 3}} pe={0}>
					<KbPrimaryFilterCardWrapper
						filterSchema={getEmployeesFilterSchema()}
						searchParamsUrl={searchParams}
						apiLink={EMPLOYEES_APIS.GET_EMPLOYEES_LIST}
					/>
				</GridCol>
				<GridCol span={{xs: 7, lg: 9}} ps={0}>
					<Box px="sm">
						<KbTopSearchPrimaryInput
							resetConfig={{
								keysToRevalidate: [
									EMPLOYEES_APIS.GET_EMPLOYEES_LIST
								],
								resetAdvanceFilter: true,
								canReset: true,
								keepQueryParams: ['recordStatus', 'search']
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
								<KbNoResultWrapper />
							</Box>
						)}
					</>
				</GridCol>
			</Grid>
		</Stack>
	);
};

export default Employees;
