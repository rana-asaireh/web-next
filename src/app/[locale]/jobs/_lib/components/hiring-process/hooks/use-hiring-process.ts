import {useState} from 'react';
import {IStage, IStageClone} from '@jobs/_lib/models/stages.interface';
import {STAGES_ORDER} from '@jobs/_lib/constants/hiring-process';

export const useHiringProcess = ({
	currentStage,
	stagesClone
}: {
	currentStage?: IStage;
	stagesClone?: IStageClone[];
}): {
	currentStageName?: string;
	getCurrentStageName: () => void;
} => {
	const [currentStageName, setCurrentStageName] = useState<
		string | undefined
	>();

	const getCurrentStageName = (): void => {
		const currentStageObject = stagesClone?.find(
			(stage) => stage._id === currentStage?.stage?._id
		);

		setCurrentStageName(
			currentStageObject?.fixed
				? STAGES_ORDER?.[currentStageObject.order]
				: currentStageObject?.action?.name
		);
	};

	return {
		currentStageName,
		getCurrentStageName
	};
};
