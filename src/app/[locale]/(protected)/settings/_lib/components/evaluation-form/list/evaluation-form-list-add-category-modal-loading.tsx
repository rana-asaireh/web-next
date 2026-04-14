import React from 'react';
import {Skeleton, Stack} from '@mantine/core';

export const EvaluationFormListAddCategoryModalLoading = (): React.ReactElement => {
	return (
		<Stack gap="md">
			<Skeleton height={60} />
			<Skeleton height={60} />
		</Stack>
	);
};
