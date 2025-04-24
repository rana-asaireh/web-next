import React, {ReactNode} from 'react';
import {TableTh, TableTr} from '@mantine/core';
import {IJbTableHead} from '@core/ui/components/jb-table/models/jb-table.interface';

const JbTableHeader = ({tableHead}: {tableHead: IJbTableHead}): ReactNode => {
	return (
		<TableTr>
			{tableHead.map(({key, value}) => {
				return <TableTh key={`${key}-${value}`}>{value}</TableTh>;
			})}
		</TableTr>
	);
};

export default JbTableHeader;
