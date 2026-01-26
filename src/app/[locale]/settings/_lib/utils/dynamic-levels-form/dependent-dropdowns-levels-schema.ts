import {ITranslateFunction} from '@bloovo/web-core/models';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {InputSchema} from '@bloovo/web-core/ui';
import {
	filterUnitsByParent,
	mapUnitToOption
} from '@settings/_lib/utils/dynamic-levels-form/dependent-dropdowns-levels';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {INPUT_TYPE} from '@bloovo/web-core/constants';

export const getLevelsFormSchema = ({
	t,
	dependentDropdownsData,
	previousValues
}: {
	t: ITranslateFunction;
	dependentDropdownsData?: IDependentDropdownsItem[];
	previousValues?: string[];
}): InputSchema[] => {
	if (!dependentDropdownsData?.length) return [];

	return dependentDropdownsData.map((item, index) => {
		// Pass all previous values up to this index for filtering
		const prevValues = index === 0 ? [] : previousValues?.slice(0, index) || [];
		const filteredUnits = filterUnitsByParent(item.units, prevValues);

		return {
			inputType: INPUT_TYPE.DROPDOWN,
			name: item.name,
			label: item.name,
			placeholder: t('select'),
			SWRConfig,
			columnsSpan: 6,
			searchable: true,
			isDebounced: false,
			clearable: true,
			options: () => filteredUnits.map(mapUnitToOption)
		} as InputSchema;
	});
};
