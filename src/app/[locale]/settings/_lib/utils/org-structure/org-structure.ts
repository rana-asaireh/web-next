import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbStepperTab} from '@bloovo/web-core/ui';
import {IOrgLevel} from '@settings/_lib/models/org-structure/org-structure.interface';

export const formatOrgStructureLevels = ({
	levels,
	t
}: {
	levels?: IOrgLevel[];
	t: ITranslateFunction;
}): IKbStepperTab[] => {
	return (
		levels?.map((level, index) => ({
			_id: `${index}`,
			label: t('level'),
			subLabel: level.name
		})) || []
	);
};
