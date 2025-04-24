import {Card, Flex} from '@mantine/core';
import HiringProcessActionStage from '@jobs/_lib/components/hiring-process/hiring-process-action-stage/hiring-process-action-stage';

const ShortlistedStage = ({
	viewOnlyStage
}: {
	viewOnlyStage?: boolean;
}): React.ReactNode => {
	return !viewOnlyStage ? (
		<Card>
			<Flex justify="flex-end">
				<HiringProcessActionStage />
			</Flex>
		</Card>
	) : (
		<></>
	);
};

export default ShortlistedStage;
