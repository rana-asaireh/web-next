import {Flex, Skeleton} from '@mantine/core';

const KbPaginationSkelton = (): React.ReactNode => {
	return (
		<Flex justify="flex-end" mt="lg" wrap="wrap" align="center" gap="sm">
			<Skeleton height={32} width={32} radius="sm" />
			<Skeleton height={32} width={32} radius="sm" />
			<Skeleton height={32} width={32} radius="sm" />
			<Skeleton height={32} width={32} radius="sm" />
			<Skeleton height={32} width={32} radius="sm" />
		</Flex>
	);
};
export default KbPaginationSkelton;
