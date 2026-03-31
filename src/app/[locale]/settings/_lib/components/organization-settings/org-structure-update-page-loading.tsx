import {ReactNode} from 'react';
import {Box, Card, Flex, Group, Skeleton, Stack} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const OrgStructureUpdatePageLoading = (): ReactNode => {
	return (
		<Stack gap="0">
			{/* Back with title */}
			<Flex align="center" gap="sm" mb="md">
				<Skeleton width={24} height={24} radius="sm" />
				<Skeleton width={120} height={24} radius="sm" />
			</Flex>

			{/* Organization Item Card */}
			<KbListPrimaryCard>
				<Flex direction="column">
					<Flex justify="space-between" align="center" mb="md">
						<Group gap="md" wrap="nowrap">
							<Skeleton width={80} height={80} radius="sm" />
							<Stack gap={6}>
								<Skeleton height={18} width={220} radius="sm" />
								<Skeleton height={14} width={160} radius="sm" />
							</Stack>
						</Group>
						<Group gap="xs">
							<Skeleton width={36} height={36} radius="sm" />
							<Skeleton width={36} height={36} radius="sm" />
						</Group>
					</Flex>

					{/* Levels Stepper */}
					<Box p="sm" style={{backgroundColor: '#f6f7fb', borderRadius: 8}}>
						<Group gap="sm" wrap="nowrap">
							{Array.from({length: 3}).map((_, index) => (
								<Flex key={index} align="center" gap="sm" flex={1}>
									<Skeleton width={28} height={28} radius="xl" />
									<Skeleton height={14} style={{flex: 1}} radius="sm" />
								</Flex>
							))}
						</Group>
					</Box>
				</Flex>
			</KbListPrimaryCard>

			{/* Action buttons row */}
			<Flex align="center" justify="space-between" my="md">
				<Skeleton width={150} height={20} radius="sm" />
				<Group>
					<Skeleton width={150} height={36} radius="sm" />
					<Skeleton width={120} height={36} radius="sm" />
				</Group>
			</Flex>

			{/* Units Tree Card */}
			<Card radius="md">
				<Stack p="md" gap="md">
					{Array.from({length: 6}).map((_, rootIndex) => (
						<Stack key={rootIndex} gap="md">
							{/* Root unit node */}
							<Flex gap="sm">
								<Skeleton width={32} height={32} radius="md" />
								<Card padding="md" bg="#f4f7fc" radius="md" style={{flex: 1}}>
									<Group justify="space-between" align="flex-start" wrap="nowrap" mb="xs">
										<Skeleton height={16} width={180} radius="sm" />
										<Group gap="xs">
											<Skeleton width={28} height={28} radius="sm" />
											<Skeleton width={28} height={28} radius="sm" />
										</Group>
									</Group>
									<Stack gap="xs">
										<Skeleton height={12} width={250} radius="sm" />
										<Skeleton height={12} width={200} radius="sm" />
									</Stack>
									<Stack gap="xs">
										<Skeleton height={12} width={250} radius="sm" />
										<Skeleton height={12} width={200} radius="sm" />
									</Stack>
									<Stack gap="xs">
										<Skeleton height={12} width={250} radius="sm" />
										<Skeleton height={12} width={200} radius="sm" />
									</Stack>
								</Card>
							</Flex>

							{/* Child unit nodes - only for first root to show hierarchy */}
							{rootIndex === 0 &&
								Array.from({length: 2}).map((_, childIndex) => (
									<Flex key={childIndex} gap="sm" ml={40}>
										<Skeleton width={10} height={10} radius="xl" mt={10} />
										<Card padding="md" bg="#f4f7fc" radius="md" style={{flex: 1}}>
											<Group justify="space-between" align="flex-start" wrap="nowrap" mb="xs">
												<Skeleton height={16} width={150} radius="sm" />
												<Group gap="xs">
													<Skeleton width={28} height={28} radius="sm" />
													<Skeleton width={28} height={28} radius="sm" />
												</Group>
											</Group>
											<Stack gap="xs">
												<Skeleton height={12} width={220} radius="sm" />
												<Skeleton height={12} width={180} radius="sm" />
											</Stack>
											<Stack gap="xs">
												<Skeleton height={12} width={220} radius="sm" />
												<Skeleton height={12} width={180} radius="sm" />
											</Stack>
											<Stack gap="xs">
												<Skeleton height={12} width={220} radius="sm" />
												<Skeleton height={12} width={180} radius="sm" />
											</Stack>
										</Card>
									</Flex>
								))}
						</Stack>
					))}
				</Stack>
			</Card>
		</Stack>
	);
};

export default OrgStructureUpdatePageLoading;
