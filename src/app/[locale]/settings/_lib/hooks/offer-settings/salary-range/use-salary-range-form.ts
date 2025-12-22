import {useLocale, useTranslations} from 'next-intl';
import {
	ISalaryRangeCreateFormReturns,
	IUseSalaryRangeFormProps
} from '@settings/_lib/models/offer-settings/salary-range.interface';
import {useSalaryRangeActions} from '@settings/_lib/hooks/offer-settings/salary-range/use-salary-range-actions';
import {FieldValues} from 'react-hook-form';
import {prepareFormData} from '@bloovo/web-core/utils';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {MAX_SALARY_RANGE_VALUE, MIN_SALARY_RANGE_VALUE} from '@settings/_lib/constants/constants';

export const useSalaryRangeForm = ({
	selectedSalaryRange,
	closeModal
}: IUseSalaryRangeFormProps): ISalaryRangeCreateFormReturns => {
	const t = useTranslations('salary_range');
	const isEdit = Boolean(selectedSalaryRange);
	const {onSubmit: submitForm, isSubmittingSalaryRange, error} = useSalaryRangeActions({closeModal});
	const local = useLocale() as LANGUAGES_ABBREVIATION;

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

	const prepareDefaultValues = () => {
		if (selectedSalaryRange) {
			const {range_from, range_to, units} = selectedSalaryRange;
			const defaultValues = {
				range: [range_from, range_to],
				...Object.fromEntries(units.map((unit) => [unit.level.name, unit._id]))
			};
			prepareFormData(defaultValues, local, '');

			return defaultValues;
		}
	};

	return {
		submitLabel: t('ok'),
		modalTitle: isEdit ? t('update_salary_range') : t('create_salary_range'),
		closeLabel: t('close'),
		onSubmit,
		isSubmittingSalaryRange,
		error,
		prepareDefaultValues
	};
};
