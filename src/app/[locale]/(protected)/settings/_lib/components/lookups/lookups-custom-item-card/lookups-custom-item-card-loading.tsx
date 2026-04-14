import {Card, Flex, Group, Skeleton, Stack} from '@mantine/core';

/**
 * Renders a loading skeleton for a list of draggable custom secondary cards.
 * It displays a list of placeholder cards with skeleton elements
 * to indicate that content is being loaded.
 *
 * @example
 * ```tsx
 * <LookupsCustomItemCardLoading />
 * ```
 *
 * @returns A React node representing the loading skeleton.
 */

const LookupsCustomItemCardLoading = (): React.ReactNode => {
	return (
		<Stack>
			{[...Array(9)].map((_, index) => (
				<Card key={index} withBorder p="md">
					<Flex justify="space-between">
						<Group wrap="nowrap">
							<Skeleton height={40} width={40} radius="sm" />
							<Skeleton height={8} width={150} radius="xl" />
						</Group>
						<Group gap="sm" wrap="nowrap">
							<Skeleton height={30} width={30} radius="sm" />
							<Skeleton height={30} width={30} radius="sm" />
						</Group>
					</Flex>
				</Card>
			))}
		</Stack>
	);
};

export default LookupsCustomItemCardLoading;
