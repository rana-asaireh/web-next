import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {Flex, Grid, GridCol, Progress, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useRatings} from './hooks/use-rating';
import {IRatingPercentageIndexing} from './models/rating';
import classes from './styles/rating.module.css';
import type {JSX} from 'react';

const RateItemProgressDetails = (): JSX.Element => {
	const t = useTranslations('rating');
	const {ratings} = useRatings();

	return (
		<Grid px="md" gutter="lg">
			{[...Array(5)].map((_, index: number) => {
				const percentageIndex = (index +
					1) as IRatingPercentageIndexing;

				return (
					<GridCol span={{base: 12, lg: 6}} key={index}>
						<Stack gap="sm">
							<Flex justify="space-between" align="center">
								<Text fz="sm" c={LAYOUT_COLORS.SUB_HEADING}>
									{`${percentageIndex} ${t('stars', {count: percentageIndex})}`}
								</Text>
								<Text fz="sm" c={LAYOUT_COLORS.SUB_HEADING}>
									{`${Math.floor(ratings?.ratingPercentages[percentageIndex] || 0)}%`}
								</Text>
							</Flex>
							<Progress
								w="100%"
								value={
									ratings?.ratingPercentages[
										percentageIndex
									] || 0
								}
								classNames={{section: classes.progressSection}}
							/>
						</Stack>
					</GridCol>
				);
			})}
		</Grid>
	);
};

export default RateItemProgressDetails;
