import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbSegmentedControl, InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {generateYearOptions} from '@core-adapter/_lib/utils/general';

export const getSegmentedCountryCitySchema = ({t}: {t: ITranslateFunction}): IKbSegmentedControl => {
	return {
		name: 'vacancy_analysis_type',
		inputType: INPUT_TYPE.SEGMENTED_CONTROL,
		options: [
			{
				label: t('country'),
				value: 'country'
			},
			{
				label: t('city'),
				value: 'city'
			}
		]
	};
};
export const getVacancyYearSchema = (): InputSchema => {
	return {
		options: () => generateYearOptions(),
		name: 'vacancy_analysis_year',
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		searchable: false,
		clearable: false,
		size: 'md'
	};
};
