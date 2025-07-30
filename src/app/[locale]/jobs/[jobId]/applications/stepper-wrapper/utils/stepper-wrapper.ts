import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {IKbStepperTab} from '@bloovo/web-core/ui';
import {IStageClone} from '@jobs/_lib/models/stages.interface';

export const formatOuterStagesStepperList = ({
	stagesClone,
	lang
}: {
	stagesClone?: IStageClone[];
	lang: LANGUAGES_ABBREVIATION;
}): IKbStepperTab[] => {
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
