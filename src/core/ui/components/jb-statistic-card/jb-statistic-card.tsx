'use client';

import {Box, Flex, Group, Skeleton, Text, Title} from '@mantine/core';
import {IconSizeValues, LAYOUT_COLORS} from '@core/ui/theme/constants';
import React from 'react';
import {IJbStatisticCard} from '@core/ui/components/models/static-card.interface';

const JbStatisticCard = ({
	LeftIcon,
	RightIcon,
	bgInfoCard,
	label,
	value = '0',
	valueColor,
	isLoading,
	isCenter,
	cardThemeColor,
	iconSize = IconSizeValues.XL,
	elementsAlign
}: IJbStatisticCard): React.ReactNode => {
	return (
		<Box
			p="md"
			bg={bgInfoCard || LAYOUT_COLORS.LIGHT_COLOR_INFO_BG}
			className="border-radius-lg"
			h="100%"
		>
			<Flex
				justify={{
					base: 'space-between',
					md: isCenter ? 'center' : 'space-between'
				}}
				align={elementsAlign}
			>
				<Group justify="flex-start">
					{!isLoading && LeftIcon && (
						<LeftIcon stroke={2} size={IconSizeValues.xl} />
					)}
					<Flex
						gap={0}
						align={{
							base: 'space-between',
							md: isCenter ? 'center' : 'space-between'
						}}
						direction="column"
					>
						{!isLoading && (
							<Title
								size="34px"
								fw={600}
								c={valueColor || LAYOUT_COLORS.HEADING}
							>
								{value}
							</Title>
						)}

						{isLoading && <Skeleton mb="xs" w="50px" h="20px" />}

						{!isLoading && (
							<Text fw={400} size="md" c="dimmed">
								{label}
							</Text>
						)}

						{isLoading && <Skeleton mb="xs" w="200px" h="20px" />}
					</Flex>
				</Group>
				{!isLoading && RightIcon && (
					<RightIcon
						stroke={2}
						size={iconSize}
						color={cardThemeColor}
					/>
				)}
			</Flex>
		</Box>
	);
};

export default JbStatisticCard;
