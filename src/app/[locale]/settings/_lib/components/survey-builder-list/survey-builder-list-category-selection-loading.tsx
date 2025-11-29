import {Box, SimpleGrid, Skeleton} from '@mantine/core';
import React from 'react';
import classes from './styles/survey-builder-list-category-selection.module.css';

export const SurveyBuilderListCategorySelectionLoading: React.FC = () => {
	return (
		<Box className={classes.checkboxGrid}>
			<SimpleGrid cols={{base: 1, md: 2, xl: 4}}>
				{Array.from({length: 4}, (_, index) => (
					<Skeleton key={index} height={50} radius="sm" />
				))}
			</SimpleGrid>
		</Box>
	);
};
