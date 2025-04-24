import React, {ReactNode} from 'react';
import {
	Table,
	TableScrollContainer,
	TableTbody,
	TableThead
} from '@mantine/core';
import JbTableHeader from '@core/ui/components/jb-table/jb-table-header/jb-table-header';
import JbTableBodyRow from '@core/ui/components/jb-table/jb-table-body-row/jb-table-body-row';
import {
	IJbTableBodyRow,
	IJbTableHead
} from '@core/ui/components/jb-table/models/jb-table.interface';
import {LAYOUT_COLORS, miscColorsArray} from '@core/ui/theme/constants';
import JbTableLoading from '@core/ui/components/jb-table/jb-table-loading/jb-table-loading';

const JbTable = ({
	tableHead,
	tableRows,
	isLoading
}: {
	tableHead: IJbTableHead;
	tableRows: IJbTableBodyRow;
	isLoading?: boolean;
}): ReactNode => {
	return (
		<TableScrollContainer minWidth={500}>
			{isLoading && <JbTableLoading />}
			{!isLoading && !!tableRows?.length && (
				<Table
					horizontalSpacing="md"
					verticalSpacing="md"
					highlightOnHover
					borderColor={miscColorsArray[0]}
					border={1}
				>
					<TableThead
						bg={LAYOUT_COLORS.TABLE_HEAD}
						c={miscColorsArray[5]}
					>
						<JbTableHeader tableHead={tableHead} />
					</TableThead>
					<TableTbody bg="white">
						<JbTableBodyRow tableRows={tableRows} />
					</TableTbody>
				</Table>
			)}
		</TableScrollContainer>
	);
};

export default JbTable;
