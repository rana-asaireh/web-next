import {IKbOption} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {IApplicationStage} from '@jobs/_lib/models/application-stages.interface';

/**
 * Converts API stage data into dropdown options.
 * Fixed stages are marked as disabled so users cannot deselect them.
 */
export const buildStagesDropdownOptions = ({
	stages,
	locale
}: {
	stages: IApplicationStage[];
	locale: string;
}): IKbOption[] => {
	return stages.map(({_id, fixed, ...restStageData}) => ({
		id: _id,
		value: _id,
		label: getFieldTranslation({field: restStageData, locale}),
		disabled: fixed
	}));
};

export const getOrderedSelectedStageIds = ({
	stages,
	selectedIds
}: {
	stages: IApplicationStage[];
	selectedIds: string[];
}): string[] => {
	return stages.filter(({_id}) => selectedIds.includes(_id)).map(({_id}) => _id);
};

export const getStagesIds = (stages: IApplicationStage[]): string[] => stages.map(({_id}) => _id);
