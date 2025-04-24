import React, {ReactNode} from 'react';
import {Grid, GridCol, Skeleton, Stack} from '@mantine/core';

const JbSelectOptionsSkeleton = ({
	isMultiSelect
}: {
	isMultiSelect: boolean;
}): ReactNode => {
	return (
		<Stack p="sm" m="xs" gap="sm">
			{Array.from({length: 10}, (_, i) => (
				<Grid key={i} gutter="sm" align="center">
					{isMultiSelect && (
						<GridCol span="content">
							<Skeleton
								width={20}
								height={20}
								radius="xs"
							></Skeleton>
						</GridCol>
					)}
					<GridCol span="auto">
						<Skeleton width="100%" height={16} radius="xs" />
					</GridCol>
				</Grid>
			))}
		</Stack>
	);
};

export default JbSelectOptionsSkeleton;
