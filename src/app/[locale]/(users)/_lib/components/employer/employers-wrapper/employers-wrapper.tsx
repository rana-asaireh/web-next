import {Grid, GridCol} from '@mantine/core';
import JbListPrimaryCard from '@core/ui/components/jb-list-primary-card/jb-list-primary-card';
import EmployerCard from '@users/_lib/components/employer/employer-card/employer-card';
import React from 'react';
import {IEmployer} from '@users/_lib/models/employers.interface';

const EmployersWrapper = ({
	employers,
	queryString
}: {
	employers: IEmployer[];
	queryString?: string;
}): React.ReactElement => {
	return (
		<Grid gutter="sm">
			{employers?.map((employer) => {
				return (
					<GridCol key={employer?._id} span={{lg: 6, sm: 12}}>
						<JbListPrimaryCard schema={{shadow: 'xs', h: '100%'}}>
							<EmployerCard
								employer={employer}
								queryString={queryString}
							/>
						</JbListPrimaryCard>
					</GridCol>
				);
			})}
		</Grid>
	);
};
export default EmployersWrapper;
