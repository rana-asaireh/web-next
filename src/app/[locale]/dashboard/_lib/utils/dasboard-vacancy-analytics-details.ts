import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbSegmentedControl, InputSchema, IKbOption} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getSegmentedCountryCitySchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbSegmentedControl => {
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
export const getVacancyYearSchema = ({
	options,
	t
}: {
	options?: string[];
	t: ITranslateFunction;
}): InputSchema => {
	return {
		options: formatVacancyYearDropdown({options, t}) ?? [],
		name: 'vacancyAnalysisYear',
		inputType: INPUT_TYPE.SELECT,
		SWRConfig,
		searchable: false,
		clearable: false
	};
};

const formatVacancyYearDropdown = ({
	options,
	t
}: {
	options?: string[];
	t: ITranslateFunction;
}): IKbOption[] | undefined => {
	return options?.map((option): IKbOption => {
		const addTranslationPrefixToNonNumberOptions = isNaN(Number(option))
			? t(option)
			: option;

		return {
			id: option,
			value: option,
			label: addTranslationPrefixToNonNumberOptions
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
