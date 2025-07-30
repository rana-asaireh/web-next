import {useMemo} from 'react';
import {HIRING_PROCESS_STAGES} from '@jobs/_lib/constants/hiring-process';
import {IStage} from '@jobs/_lib/models/stages.interface';
import {IKbStepperTab} from '@bloovo/web-core/ui';

const isStageTabDisabled = ({
	index,
	activeIndex,
	tab,
	currentStage
}: {
	index: number;
	activeIndex: number;
	tab: IKbStepperTab;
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
	tabsList: IKbStepperTab[];
	activeStep: string;
	currentStage?: IStage;
}): {getAllowedStagesToView: IKbStepperTab[]} => {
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
