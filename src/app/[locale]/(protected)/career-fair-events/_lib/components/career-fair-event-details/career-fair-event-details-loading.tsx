import React from 'react';
import {Flex, Skeleton, Stack} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const detailInfoLines = Array.from({length: 5});

const CareerFairEventDetailsLoading: React.FC = () => {
	return (
		<Stack gap="md">
			<Flex w="100%" justify="space-between" align="center">
				<Skeleton w={{base: '60%', sm: 240}} h={24} radius="md" />
				<Flex direction="row" gap="xs" justify="flex-end" align="flex-end" miw={120}>
					<Skeleton w={140} h={36} radius="md" />
					<Skeleton w={36} h={36} radius="md" />
				</Flex>
			</Flex>
			<Stack gap="md">
				<KbListPrimaryCard>
					<Flex align="flex-start" gap="sm">
						<Skeleton w={123} h={123} radius="md" />
						<Flex gap={8} direction="column" flex={1} miw={0}>
							<Skeleton w="30%" h={18} radius="sm" />
							{detailInfoLines.map((_, index) => (
								<Skeleton key={`details-${index}`} w={{base: '90%', sm: 280}} h={14} radius="sm" />
							))}
						</Flex>
						<Flex direction="row" gap="xs" justify="flex-end" align="flex-end" miw={120}>
							<Skeleton w={36} h={36} radius="md" />
							<Skeleton w={36} h={36} radius="md" />
							<Skeleton w={36} h={36} radius="md" />
						</Flex>
					</Flex>
				</KbListPrimaryCard>
			</Stack>
			<Skeleton w={{base: '65%', sm: 240}} h={24} radius="md" />
		</Stack>
	);
};

export default CareerFairEventDetailsLoading;
