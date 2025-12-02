import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {OFFER_API_LINKS} from '@settings/_lib/constants/api';
import {ISalaryScaleItem} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {Control, useWatch} from 'react-hook-form';
import {IOfferLetterFormValues} from '@settings/_lib/models/offer-letter.interface';

export const useSalaryScaleLevels = ({
	control
}: {
	control: Control<IOfferLetterFormValues, IOfferLetterFormValues>;
}): {
	salaryScaleData?: ISalaryScaleItem[];
	getDisabledField: ({index}: {index: number}) => boolean;
} => {
	const {data: salaryScaleData} = useKbFetch<ISalaryScaleItem[]>({
		url: OFFER_API_LINKS.OFFER_LETTERS_SALARY_SCALE_LEVELS
	});
	const watchedValues = useWatch({
		control,
		name: salaryScaleData?.map((s) => s?.name ?? '') || []
	}) as unknown as (string | undefined)[] | undefined;
	const watched = Array.isArray(watchedValues) ? watchedValues : [];

	const prevValue = ({index}: {index: number}) => (index === 0 ? undefined : watched[index - 1]);
	const getDisabledField = ({index}: {index: number}) =>
		index === 0 ? false : prevValue({index}) === undefined || prevValue({index}) === '';

	return {
		salaryScaleData,
		getDisabledField
	};
};
