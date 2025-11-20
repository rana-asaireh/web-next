import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Box, Flex, Skeleton, Stack} from '@mantine/core';

const InputBuilderFormLoading = (): React.ReactNode => (
	<Stack>
		<KbListPrimaryCard>
			<Stack gap="md">
				<Skeleton height={40} radius="sm" />
				<Skeleton height={100} radius="sm" />
				<Skeleton height={40} radius="sm" />
				<Skeleton height={40} radius="sm" />
				<Skeleton height={40} radius="sm" />
				<Skeleton height={40} radius="sm" />
				<Skeleton height={100} radius="sm" />
			</Stack>
		</KbListPrimaryCard>
		<Flex justify="flex-end">
			<Box w={{xs: '100%', md: '20%'}}>
				<Skeleton height={40} radius="sm" width="100%" />
			</Box>
		</Flex>
	</Stack>
);
export default InputBuilderFormLoading;
