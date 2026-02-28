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
	return stages.map(({_id, fixed, ...rest}) => ({
		id: _id,
		value: _id,
		label: getFieldTranslation({field: {_id, fixed, ...rest}, locale}),
		disabled: fixed
	}));
};

/**
 * Guarantees fixed stages are always part of the selection,
 * even if the user's action accidentally excluded them.
 * Returns a Set of all IDs that should be selected.
 */
export const ensureFixedStagesIncluded = ({
	selectedIds,
	stages
}: {
	selectedIds: string[];
	stages: IApplicationStage[];
}): Set<string> => {
	const result = new Set(selectedIds);
	for (const stage of stages) {
		if (stage.fixed) result.add(stage._id);
	}

	return result;
};

/**
 * Sorts stage IDs by their original order from the API response.
 * Stages that are not in the requiredIds set are excluded.
 * (The API returns stages sorted by `order:asc`, so filtering
 *  stagesData in array order preserves that sort.)
 */
export const sortStageIdsByOriginalOrder = ({
	requiredIds,
	stages
}: {
	requiredIds: Set<string>;
	stages: IApplicationStage[];
}): string[] => {
	return stages.filter((stage) => requiredIds.has(stage._id)).map((stage) => stage._id);
};

/**
 * Compares the current form value with the corrected value
 * to decide if a form update is needed (prevents infinite loops).
 */
export const hasStageSelectionChanged = ({
	currentIds,
	correctedIds
}: {
	currentIds: string[];
	correctedIds: string[];
}): boolean => {
	if (currentIds.length !== correctedIds.length) return true;

	return correctedIds.some((id, index) => id !== currentIds[index]);
};
