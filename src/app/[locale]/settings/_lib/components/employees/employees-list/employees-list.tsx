'use client';

import EmployeeCard from '@users/_lib/components/employer/employee/employee-card';
import {Flex, Grid, GridCol} from '@mantine/core';
import useEmployees from '@users/_lib/hooks/use-employees';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {useCurrentUser} from '@/providers/current-user-provider';

const EmployeesList = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): React.ReactNode => {
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {employees} = useEmployees({queryString});
	const {user} = useCurrentUser();

	return (
		<>
			{!!employees?.docs.length && (
				<Grid gutter="sm">
					{employees?.docs?.map((employee) => {
						return (
							<GridCol key={employee?._id} span={{lg: 6}}>
								<KbListPrimaryCard schema={{shadow: 'xs'}}>
									<EmployeeCard
										employee={employee}
										isCurrentLoggedUser={
											user?._id === employee?._id
										}
									/>
								</KbListPrimaryCard>
							</GridCol>
						);
					})}
				</Grid>
			)}

			{!!employees?.pages && (
				<Flex justify="flex-end" mt="lg">
					<KbPagination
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
