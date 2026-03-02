import {useTranslations} from 'next-intl';
import {
	ISalaryRangeCreateFormReturns,
	IUseSalaryRangeFormProps
} from '@settings/_lib/models/offer-settings/salary-range.interface';
import {useSalaryRangeActions} from '@settings/_lib/hooks/offer-settings/salary-range/use-salary-range-actions';
import {FieldValues} from 'react-hook-form';
import {MAX_SALARY_RANGE_VALUE, MIN_SALARY_RANGE_VALUE} from '@settings/_lib/constants/constants';
import {OFFER_API_LINKS} from '@settings/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';

export const useSalaryRangeForm = ({
	selectedSalaryRange,
	closeModal
}: IUseSalaryRangeFormProps): ISalaryRangeCreateFormReturns => {
	const t = useTranslations('salary_range');
	const isEdit = Boolean(selectedSalaryRange);
	const {onSubmit: submitForm, isSubmittingSalaryRange, error} = useSalaryRangeActions({closeModal});

	const {data: salaryScaleData} = useKbFetch<IDependentDropdownsItem[]>({
		url: OFFER_API_LINKS.OFFER_LETTERS_SALARY_SCALE_LEVELS
	});

	const onSubmit = async ({range, ...rest}: FieldValues) => {
		const units = Object.values(rest).filter((unit) => typeof unit === 'string' && unit.trim() !== '');
		const formValue = {
			units,
			range_from: Number(range?.[0] ?? MIN_SALARY_RANGE_VALUE),
			range_to: Number(range?.[1] ?? MAX_SALARY_RANGE_VALUE),
			_id: selectedSalaryRange?._id
		} as FieldValues;
		await submitForm({
			formValue,
			actionType: isEdit ? 'update' : 'create'
		});
	};

	return {
		submitLabel: t('ok'),
		modalTitle: isEdit ? t('update_salary_range') : t('create_salary_range'),
		closeLabel: t('close'),
		onSubmit,
		isSubmittingSalaryRange,
		error,
		salaryScaleData
	};
};
