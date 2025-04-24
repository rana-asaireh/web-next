import {IJbStepperTab} from '@/core/ui/components/jb-stepper/models/stepper-tab.interface';

export interface IHiringProcessStagePayload {
	viewOnlyStage?: boolean;
	activeTab?: IJbStepperTab;
}
