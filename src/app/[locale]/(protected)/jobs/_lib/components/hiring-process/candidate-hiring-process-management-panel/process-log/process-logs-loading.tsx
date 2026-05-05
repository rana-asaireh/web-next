import {Flex, Skeleton} from '@mantine/core';

const ProcessLogsLoading = (): React.ReactNode => {
	return (
		<Flex gap="lg" direction="column">
			{[...Array(3)].map((_, index) => (
				<Flex key={index} direction="column" gap="sm">
					<Skeleton height="16px" width="100" radius="0.125rem" />
					<Skeleton height={40} width="100%" radius="sm" />
				</Flex>
			))}
		</Flex>
	);
};

export default ProcessLogsLoading;
