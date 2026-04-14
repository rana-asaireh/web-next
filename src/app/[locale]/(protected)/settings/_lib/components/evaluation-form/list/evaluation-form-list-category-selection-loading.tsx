import {SimpleGrid, Skeleton} from '@mantine/core';
import React from 'react';
import {KbCheckboxCardWrapper} from '@bloovo/web-core/ui';

export const EvaluationFormListCategorySelectionLoading: React.FC = () => {
	return (
		<KbCheckboxCardWrapper>
			<SimpleGrid cols={{base: 1, md: 2, xl: 4}}>
				{Array.from({length: 4}, (_, index) => (
					<Skeleton key={index} height={50} radius="sm" />
				))}
			</SimpleGrid>
		</KbCheckboxCardWrapper>
	);
};
