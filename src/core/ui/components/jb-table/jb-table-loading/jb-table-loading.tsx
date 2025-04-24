import React from 'react';
import {
	Skeleton,
	Table,
	TableTbody,
	TableTd,
	TableTh,
	TableThead,
	TableTr
} from '@mantine/core';
import {miscColorsArray} from '@/core/ui/theme/constants';

const JbTableLoading = (): React.ReactNode => {
	return (
		<Table
			horizontalSpacing="md"
			verticalSpacing="md"
			highlightOnHover
			borderColor={miscColorsArray[0]}
		>
			<TableThead>
				<TableTr>
					{[...Array(5)].map((_, index) => (
						<TableTh key={index}>
							<Skeleton height={20} width="80%" radius="sm" />
						</TableTh>
					))}
				</TableTr>
			</TableThead>
			<TableTbody bg="white">
				{[...Array(10)].map((_, rowIndex) => (
					<TableTr key={rowIndex}>
						{[...Array(5)].map((_, colIndex) => (
							<TableTd mt="md" key={colIndex}>
								<Skeleton height={20} width="90%" radius="sm" />
							</TableTd>
						))}
					</TableTr>
				))}
			</TableTbody>
		</Table>
	);
};

export default JbTableLoading;
