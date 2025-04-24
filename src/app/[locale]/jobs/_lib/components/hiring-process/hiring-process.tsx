import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import {HiringProcessStage} from '@jobs/_lib/models/hiring-process.type';
import {getHiringProcessStageActiveComponent} from '@jobs/_lib/utils/hiring-process/hiring-process';
import {Stack} from '@mantine/core';
import React, {useEffect} from 'react';
import {useHiringProcess} from './hooks/use-hiring-process';
import {STAGES_ORDER} from '@jobs/_lib/constants/hiring-process';
import {revalidateJobPost} from '@jobs/_lib/utils/jobs';
import {revalidateApplication} from '@jobs/_lib/utils/applications';
import {IJbStepperTab} from '@/core/ui/components/jb-stepper/models/stepper-tab.interface';
import JbScrollToTopWrapper from '@/core/ui/components/jb-scroll-to-top-wrapper/jb-scroll-to-top-wrapper';

const HiringProcess = ({
	activeTab
}: {
	activeTab?: IJbStepperTab;
}): React.ReactNode => {
	const {stagesClone, currentStage, jobPost, applicationId} =
		useInternalStages();
	const {getCurrentStageName, currentStageName} = useHiringProcess({
		currentStage,
		stagesClone
	});

	const stageName =
		activeTab?.action ||
		activeTab?.label?.toLowerCase() ||
		currentStageName;

	const HiringStage = getHiringProcessStageActiveComponent(
		stageName as HiringProcessStage
	);

	const displayHiringStage = !!HiringStage && stagesClone && currentStage;
	// this will be true when clicked on a stage before current stage
	const isStageViewOnly =
		!!activeTab?._id && activeTab?._id !== currentStage?.stage?._id;

	useEffect(() => {
		getCurrentStageName();
		// Move candidate to next stage if on applied.
		if (currentStageName === STAGES_ORDER['1']) {
			revalidateJobPost({jobPost});
			revalidateApplication({applicationId: applicationId as string});
		}
	}, [stagesClone, currentStage, currentStageName]);

	return (
		<Stack h="100%">
			{displayHiringStage && (
				<JbScrollToTopWrapper dependencyKeys={[currentStage._id]}>
					<HiringStage
						viewOnlyStage={isStageViewOnly}
						activeTab={activeTab}
					/>
				</JbScrollToTopWrapper>
			)}
		</Stack>
	);
};

export default HiringProcess;
