import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {ISalaryScaleItem} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const getLevelsFormSchema = ({
	t,
	scale,
	disabled
}: {
	t: ITranslateFunction;
	scale: ISalaryScaleItem;
	locale: string;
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
			return scale.units?.map(({name, _id}) => ({
				label: name,
				value: _id,
				id: _id
			}));
		},
		disabled
	};
};
