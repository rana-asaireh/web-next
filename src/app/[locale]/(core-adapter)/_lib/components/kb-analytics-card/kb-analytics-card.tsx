'use client';

import {Box, Card, Flex, Group, Skeleton, Stack, Text, ThemeIcon} from '@mantine/core';
import {KbAnalyticsCardProps} from '@core-adapter/_lib/model/kb-analytics-card.interface';
import {buildMantineIconColor} from '@core-adapter/_lib/utils/kb-analytics-card.utils';

export type {KbAnalyticsCardProps};

const KbAnalyticsCard = ({
	value,
	label,
	icon: Icon,
	iconPosition = 'left',
	iconSize = 24,
	iconColor,
	bg = 'white',
	isLoading,
	withIconCircled,
	p = 'sm',
	radius = 'md',
	withBorder,
	shadow = 'xs'
}: KbAnalyticsCardProps): React.ReactNode => {
	const renderContent = () => (
		<Stack gap="0">
			<Text component="span" fw={500} fz={28} c="dark.9">
				{value}
			</Text>
			<Text component="span" fw="normal">
				{label}
			</Text>
		</Stack>
	);

	const renderIcon = () => {
		if (!Icon) return null;

		if (withIconCircled) {
			return (
				<ThemeIcon size={Number(iconSize) * 1.8} radius="xl" color={iconColor || 'primary'} variant="light">
					<Icon size={iconSize} />
				</ThemeIcon>
			);
		}

		return <Icon size={iconSize} color={iconColor ? buildMantineIconColor({iconColor}) : undefined} />;
	};

	return (
		<Card withBorder={withBorder} radius={radius} p={p} bg={bg} shadow={shadow} h="100%">
			{isLoading ? (
				<Stack gap="xs">
					<Skeleton h={30} w="60%" radius="xs" />
					<Skeleton h={15} w="40%" radius="xs" />
				</Stack>
			) : (
				<Flex justify="space-between" align="flex-start" gap="md">
					<Group align="center">
						{iconPosition === 'left' && <Box pt={4}>{renderIcon()}</Box>}
						{renderContent()}
					</Group>
					{iconPosition === 'right' && <Box pt={4}>{renderIcon()}</Box>}
				</Flex>
			)}
		</Card>
	);
};

export default KbAnalyticsCard;
