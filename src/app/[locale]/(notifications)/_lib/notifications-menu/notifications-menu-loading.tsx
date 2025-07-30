import {Flex, Skeleton, Box, Divider} from '@mantine/core';

const NotificationsMenuLoading = (): React.ReactNode => {
	return (
		<>
			{[...Array(5)].map((_, index) => (
				<Box key={index}>
					<Flex gap="sm" px="md" py="lg">
						<Box>
							<Skeleton height={30} width={30} radius="xl" />
						</Box>
						<Box w="100%">
							<Skeleton height={15} width="90%" radius="xl" />
							<Skeleton
								mt="sm"
								height={10}
								width={80}
								radius="xl"
							/>
						</Box>
					</Flex>
					<Divider />
				</Box>
			))}
		</>
	);
};
export default NotificationsMenuLoading;
