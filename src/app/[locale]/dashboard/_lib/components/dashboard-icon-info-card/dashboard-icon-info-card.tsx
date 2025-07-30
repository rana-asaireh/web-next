'use client';

import {Group, ThemeIcon, Text, Stack, Skeleton, Tooltip} from '@mantine/core';
import React from 'react';
import {
	IconSizeValues,
	infoColorsArray,
	LAYOUT_COLORS
} from '@bloovo/web-core/theme';
import {IDashboardIconInfoCard} from '@locale/dashboard/_lib/models/dashboard-icon-info-card.interface';
import {formatNumber} from '@bloovo/web-core/utils';

const DashboardIconInfoCard = ({
	title,
	value = '0',
	Icon,
	colorIcon,
	bgIcon,
	isLoading,
	iconSize = 'lg',
	themeIconSize = 'lg'
}: IDashboardIconInfoCard): React.ReactNode => {
	return (
		<Group>
			{!isLoading && (
				<ThemeIcon
					bg={bgIcon || infoColorsArray[1]}
					c={colorIcon || infoColorsArray[6]}
					size={themeIconSize}
				>
					<Icon size={IconSizeValues?.[iconSize]} stroke={2} />
				</ThemeIcon>
			)}
			{isLoading && <Skeleton w={40} h={40} />}
			<Stack gap="0" w="75%">
				{!isLoading && (
					<Text size="xl" fw="bold" c={LAYOUT_COLORS.HEADING}>
						{formatNumber({value})}
					</Text>
				)}
				{isLoading && <Skeleton mb="xs" w="50px" h="20px" />}

				{!isLoading && (
					<Tooltip
						withArrow
						multiline
						maw={300}
						label={title}
						position="top"
						className="word-break-all"
					>
						<Text
							size="sm"
							c={LAYOUT_COLORS.SUB_HEADING}
							w="fit-content"
							maw="70%"
							truncate="end"
						>
							{title}
						</Text>
					</Tooltip>
				)}

				{isLoading && <Skeleton w="70px" h="20px" />}
			</Stack>
		</Group>
	);
};

export default DashboardIconInfoCard;
