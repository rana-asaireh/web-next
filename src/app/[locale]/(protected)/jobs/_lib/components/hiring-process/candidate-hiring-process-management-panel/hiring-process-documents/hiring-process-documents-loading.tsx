import {Divider, Flex, Skeleton, Stack} from '@mantine/core';

const HiringProcessDocumentsLoading = (): React.ReactNode => {
	return (
		<>
			{[...Array(6)].map((_, index) => (
				<Stack key={index}>
					<Flex w="100%" gap="md" p="md">
						<Stack w="100%" gap="xs">
							<Skeleton height={18} width="30%" />
							<Skeleton height={16} width="40%" />
							<Skeleton height={16} width="40%" />
						</Stack>
						<Skeleton height={32} width={32} />
					</Flex>
					<Divider />
				</Stack>
			))}
		</>
	);
};

export default HiringProcessDocumentsLoading;
