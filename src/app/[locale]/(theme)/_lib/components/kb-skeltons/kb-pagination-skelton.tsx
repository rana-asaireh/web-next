import {Flex, Skeleton} from '@mantine/core';

const KbPaginationSkelton = (): React.ReactNode => {
	return (
		<Flex justify="flex-end" mt="lg" wrap="wrap" align="center" gap="sm">
			<Skeleton height={32} width={200} radius="sm" />
		</Flex>
	);
};
export default KbPaginationSkelton;
