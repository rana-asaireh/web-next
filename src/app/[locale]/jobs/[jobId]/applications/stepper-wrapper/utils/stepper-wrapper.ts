import {IStageClone} from '@jobs/_lib/models/stages.interface';
import {IJbStepperTab} from '@core/ui/components/jb-stepper/models/stepper-tab.interface';
import {LANGUAGES} from '@core/models/core.type';

export const formatOuterStagesStepperList = ({
	stagesClone,
	lang
}: {
	stagesClone?: IStageClone[];
	lang: LANGUAGES;
}): IJbStepperTab[] => {
	return (
		stagesClone?.map(({_id, translations, name, applicantsCount}) => {
			return {
				_id,
				label: translations?.[lang]?.name || name,
				count: applicantsCount
			};
		}) || []
	);
};
