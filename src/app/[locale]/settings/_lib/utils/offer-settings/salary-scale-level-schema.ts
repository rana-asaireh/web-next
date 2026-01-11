import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {ISalaryScaleItem} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';

const mapUnitToOption = ({name, _id}: {name: string; _id: string}): IKbOption => ({
	label: name,
	value: _id,
	id: _id
});
export const getLevelsFormSchema = ({
	t,
	scale,
	disabled,
	watchedValues,
	isFirstField
}: {
	t: ITranslateFunction;
	scale: ISalaryScaleItem;
	locale: string;
	disabled: boolean;
	watchedValues: string[];
	isFirstField?: boolean;
}): InputSchema => {
	const units = scale.units ?? [];
	const options = (): IKbOption[] => {
		if (isFirstField) {
			return units.map(mapUnitToOption);
		}
		if (!watchedValues.length) {
			return [];
		}

		return units
			.filter(
				(unit): unit is typeof unit & {parent: string} => !!unit.parent && watchedValues.includes(unit.parent)
			)
			.map(mapUnitToOption);
	};

	return {
		inputType: INPUT_TYPE.DROPDOWN,
		name: scale.name,
		label: scale.name,
		placeholder: t('select'),
		SWRConfig,
		columnsSpan: 12,
		searchable: true,
		isDebounced: false,
		options,
		disabled
	};
};
