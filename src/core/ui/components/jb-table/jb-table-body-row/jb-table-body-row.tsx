import {TableTd, TableTr} from '@mantine/core';
import React, {ReactNode} from 'react';
import {IJbTableBodyRow} from '@core/ui/components/jb-table/models/jb-table.interface';

const JbTableBodyRow = ({
	tableRows
}: {
	tableRows: IJbTableBodyRow;
}): ReactNode => {
	return (
		<>
			{!!tableRows?.length &&
				tableRows?.map((tableRow, index) => (
					<TableTr key={index}>
						{tableRow?.map(({key, value}, index) => {
							return (
								<TableTd
									mt="md"
									key={`${key}-${value}-${index}`}
								>
									{value}
								</TableTd>
							);
						})}
					</TableTr>
				))}
		</>
	);
};

export default JbTableBodyRow;
