import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {ISalaryScaleItem} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {ITranslateFunction, LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {getFieldTranslation} from '@bloovo/web-core/utils';

export const getLevelsFormSchema = ({
	t,
	scale,
	disabled,
	locale
}: {
	t: ITranslateFunction;
	scale: ISalaryScaleItem;
	locale: LANGUAGES_ABBREVIATION;
	disabled: boolean;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.DROPDOWN,
		name: scale.name,
		label: scale.name,
		placeholder: t('select'),
		SWRConfig,
		columnsSpan: 12,
		searchable: true,
		isDebounced: false,
		options: (): IKbOption[] => {
			return scale.units?.map(({_id}, index) => ({
				label: getFieldTranslation({
					field: scale.units[index],
					locale
				}),
				value: _id,
				id: _id
			}));
		},
		disabled
	};
};
