import {Card, Flex} from '@mantine/core';
import HiringProcessActionStage from '@jobs/_lib/components/hiring-process/hiring-process-action-stage/hiring-process-action-stage';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';

const ReviewedStage = ({
	viewOnlyStage
}: {
	viewOnlyStage?: boolean;
}): React.ReactNode => {
	const {isJobseekerDeleted} = useInternalStages();

	return !viewOnlyStage && !isJobseekerDeleted ? (
		<Card>
			<Flex justify="flex-end">
				<HiringProcessActionStage />
			</Flex>
		</Card>
	) : (
		<></>
	);
};

export default ReviewedStage;
