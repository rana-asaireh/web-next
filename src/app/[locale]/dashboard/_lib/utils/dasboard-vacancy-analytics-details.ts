import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbSegmentedControl, InputSchema, IKbOption} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getSegmentedCountryCitySchema = ({t}: {t: ITranslateFunction}): IKbSegmentedControl => {
	return {
		name: 'vacancyAnalysisType',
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
		options: () => formatVacancyYearDropdown(),
		name: 'vacancyAnalysisYear',
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		searchable: false,
		clearable: false,
		size: 'md'
	};
};

const formatVacancyYearDropdown = (): IKbOption[] => {
	const years = ['2023', '2024', '2025', '2026'];

	return years.map((option): IKbOption => {
		return {
			id: option,
			value: option,
			label: option
		};
	});
};

export const getDefaultValues = (): {
	vacancyAnalysisType: string;
	vacancyAnalysisYear: string;
} => {
	return {
		vacancyAnalysisType: 'country',
		vacancyAnalysisYear: 'all'
	};
};
