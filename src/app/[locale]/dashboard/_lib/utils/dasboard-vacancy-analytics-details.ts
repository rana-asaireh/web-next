import {ITranslateFunction} from '@core/models/translation.interface';
import {IJbSegmentedControl} from '@core/ui/components/jb-segmented-control/models/jb-segmented-control.interface';
import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {InputSchema} from '@core/ui/components/models/input-base.type';
import {IJbOption} from '@core/ui/components/models/input-base.interface';

export const getSegmentedCountryCitySchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbSegmentedControl => {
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
}): IJbOption[] | undefined => {
	return options?.map((option): IJbOption => {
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
