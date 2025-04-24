'use client';

import EmployeeCard from '@users/_lib/components/employer/employee/employee-card';
import {Flex, Grid, GridCol} from '@mantine/core';
import JbListPrimaryCard from '@/core/ui/components/jb-list-primary-card/jb-list-primary-card';
import useEmployees from '@users/_lib/hooks/use-employees';
import {convertSearchParamsToQueryString} from '@/core/utils/general';
import JbPagination from '@/core/ui/components/jb-pagination/jb-pagination';

const EmployeesList = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): React.ReactNode => {
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {employees} = useEmployees({queryString});

	return (
		<>
			{!!employees?.docs.length && (
				<Grid gutter="sm">
					{employees?.docs?.map((employee) => {
						return (
							<GridCol key={employee?._id} span={{lg: 6}}>
								<JbListPrimaryCard schema={{shadow: 'xs'}}>
									<EmployeeCard
										employee={employee}
										queryString={queryString}
									/>
								</JbListPrimaryCard>
							</GridCol>
						);
					})}
				</Grid>
			)}

			{!!employees?.pages && (
				<Flex justify="flex-end" mt="lg">
					<JbPagination
						page={employees?.page as number}
						pages={employees?.pages as number}
						queryString={queryString}
					/>
				</Flex>
			)}
		</>
	);
};

export default EmployeesList;
