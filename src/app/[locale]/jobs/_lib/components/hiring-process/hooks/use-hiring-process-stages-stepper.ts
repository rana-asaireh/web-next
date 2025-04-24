import {useMemo} from 'react';
import {IJbStepperTab} from '@/core/ui/components/jb-stepper/models/stepper-tab.interface';
import {HIRING_PROCESS_STAGES} from '@jobs/_lib/constants/hiring-process';
import {IStage} from '@jobs/_lib/models/stages.interface';

const isStageTabDisabled = ({
	index,
	activeIndex,
	tab,
	currentStage
}: {
	index: number;
	activeIndex: number;
	tab: IJbStepperTab;
	currentStage?: IStage;
}): boolean => {
	return (
		index > activeIndex ||
		(tab?.action === HIRING_PROCESS_STAGES.SUCCESSFUL &&
			currentStage?.stage?.name.toLowerCase() !==
				HIRING_PROCESS_STAGES.SUCCESSFUL)
	);
};

const useHiringProcessStagesStepper = ({
	tabsList,
	activeStep,
	currentStage
}: {
	tabsList: IJbStepperTab[];
	activeStep: string;
	currentStage?: IStage;
}): {getAllowedStagesToView: IJbStepperTab[]} => {
	const getAllowedStagesToView = useMemo(() => {
		const activeIndex = tabsList.findIndex((tab) => tab._id === activeStep);

		return tabsList.map((tab, index) => ({
			...tab,
			disabled: isStageTabDisabled({
				index,
				activeIndex,
				tab,
				currentStage
			})
		}));
	}, [tabsList, activeStep, currentStage]);

	return {
		getAllowedStagesToView
	};
};

export default useHiringProcessStagesStepper;
