import {KbListSecondaryCardLoading} from '@bloovo/web-core/ui';
import {Group, Skeleton, Stack, Flex, GridColProps} from '@mantine/core';
import {ReactNode} from 'react';

const KbPrimaryListLoading = ({
	withFilter,
	numberOfRightActions = 1,
	cardSpan = {base: 12, sm: 6}
}: {
	withFilter?: boolean;
	numberOfRightActions?: number;
	cardSpan?: GridColProps['span'];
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
					<Flex
						flex={1}
						gap="xs"
						wrap="nowrap"
						w="100%"
						justify={{base: 'flex-start', lg: 'flex-end'}}
					>
						{Array.from({length: numberOfRightActions}).map(
							(_, i) => (
								<Skeleton
									key={i}
									h={41}
									w={{base: '100%', md: 150}}
									radius="md"
								/>
							)
						)}
					</Flex>
				)}
			</Flex>

			{/* User Group Cards Skeleton */}
			<KbListSecondaryCardLoading span={cardSpan} numberOfCards={10} />
		</Stack>
	);
};

export default KbPrimaryListLoading;
