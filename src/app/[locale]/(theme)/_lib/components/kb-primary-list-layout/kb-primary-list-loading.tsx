import {KbListSecondaryCardLoading} from '@bloovo/web-core/ui';
import {Group, Skeleton, Stack, Flex, GridColProps, Box, Grid} from '@mantine/core';
import {ReactNode} from 'react';

/**
 * Loading skeleton layout for KB Primary List.
 * Displays header skeletons and list card loading placeholders.
 *
 * @param {boolean} [props.withFilter] - Whether to show filter button skeleton in header
 * @param {number} [props.numberOfRightActions=1] - Number of right action skeletons in header
 * @param {GridColProps['span']} [props.cardSpan={base:12,sm:6}] - Grid span for each card skeleton
 * @param {number} [props.numberOfCards=10] - Number of card skeletons to display
 * @returns {ReactNode} Loading skeleton layout
 */

const KbPrimaryListPageLoading = ({
	withFilter,
	numberOfRightActions = 1,
	cardSpan = {base: 12, sm: 6},
	numberOfCards = 10,
	numberOfActions,
	contentLoading
}: {
	/** Whether to show filter button skeleton in header */
	withFilter?: boolean;
	/** Number of right action skeletons in header */
	numberOfRightActions?: number;
	/** Grid span for each card skeleton */
	cardSpan?: GridColProps['span'];
	/** Number of card skeletons to display */
	numberOfCards?: number;
	contentLoading?: ReactNode;
	numberOfActions?: number;
}): ReactNode => {
	const leftHeaderGroupCount = withFilter ? 4 : 3;

	return (
		<Stack gap="md">
			{/* Header Skeleton */}
			<Flex
				justify={{base: 'flex-start', md: 'space-between'}}
				align="center"
				wrap="wrap"
				rowGap="sm"
				direction={{base: 'column', md: 'row'}}
			>
				{/* Left group */}
				<Group gap="sm" flex={1} w="100%" wrap="nowrap">
					{Array.from({length: leftHeaderGroupCount}).map((_, i) => {
						const searchInput = i === 0;
						const filterButton = i === leftHeaderGroupCount - 1;
						const withMargin = withFilter && filterButton;
						const width = searchInput
							? {base: 233, lg: '100%'}
							: filterButton && withFilter
								? {base: 41, md: 88}
								: 41;

						return (
							<Skeleton
								key={i}
								h={41}
								w={width}
								radius="md"
								{...(withMargin && {mx: 'xs'})}
								{...(searchInput && {style: {flex: 1}})} // make it grow
							/>
						);
					})}
				</Group>

				{/* Right group */}
				{numberOfRightActions > 0 && (
					<Flex flex={1} gap="xs" wrap="nowrap" w="100%" justify={{base: 'flex-start', lg: 'flex-end'}}>
						{Array.from({length: numberOfRightActions}).map((_, i) => (
							<Skeleton key={i} h={41} w={{base: '100%', md: 150}} radius="md" />
						))}
					</Flex>
				)}
			</Flex>

			{/* Cards Skeleton */}
			{contentLoading ? (
				<Box>
					<Grid gutter="md">
						{Array.from({length: numberOfCards}).map((_, i) => (
							<Grid.Col key={i} span={cardSpan}>
								{contentLoading}
							</Grid.Col>
						))}
					</Grid>
				</Box>
			) : (
				<KbListSecondaryCardLoading
					span={cardSpan}
					numberOfActions={numberOfActions}
					numberOfCards={numberOfCards}
				/>
			)}
		</Stack>
	);
};

export default KbPrimaryListPageLoading;
