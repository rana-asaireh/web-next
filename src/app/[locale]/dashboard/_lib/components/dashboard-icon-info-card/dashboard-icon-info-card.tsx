'use client';

import {Group, ThemeIcon, Text, Stack, Skeleton, Tooltip} from '@mantine/core';
import React from 'react';
import {IconSizeValues, infoColorsArray} from '@bloovo/web-core/theme';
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
		<Group wrap="nowrap" align="center" gap="md">
			{!isLoading && (
				<ThemeIcon
					bg={bgIcon || infoColorsArray[1]}
					c={colorIcon || infoColorsArray[6]}
					size={themeIconSize}
					radius="md"
				>
					<Icon size={IconSizeValues?.[iconSize]} stroke={2} />
				</ThemeIcon>
			)}
			{isLoading && <Skeleton w={40} h={40} />}
			<Stack gap="xs" flex={1}>
				{!isLoading && (
					<Text size="xl" fw="500" c="dark.9" lh={1.1}>
						{formatNumber({value})}
					</Text>
				)}
				{isLoading && <Skeleton mb="xs" w="50px" h="20px" />}

				{!isLoading && (
					<Tooltip withArrow multiline maw={300} label={title} position="top" className="word-break-all">
						<Text fz="14" c="dark.9" w="fit-content" maw="100%" truncate="end" lh={1.1}>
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
