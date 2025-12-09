import {useTranslations} from 'next-intl';
import {ISalaryRange, ISalaryRangeCreateFormReturns} from '@settings/_lib/models/offer-settings/salary-range.interface';
import {useSalaryRangeActions} from '@settings/_lib/hooks/salary-range/use-salary-range-actions';
import {FieldValues} from 'react-hook-form';
interface IUseSalaryRangeFormProps {
	selectedSalaryRange?: ISalaryRange;
	closeModal: () => void;
}
export const useSalaryRangeForm = ({
	selectedSalaryRange,
	closeModal
}: IUseSalaryRangeFormProps): ISalaryRangeCreateFormReturns => {
	const t = useTranslations('salary_range');
	const isEdit = Boolean(selectedSalaryRange);
	const {onSubmit: submitForm, isSubmittingSalaryRange, error} = useSalaryRangeActions({closeModal});

	const onSubmit = async (data: FieldValues) => {
		const {range, ...rest} = data;
		const units = Object.values(rest).filter((unit) => typeof unit === 'string' && unit.trim() !== '');
		const formValue = {
			units,
			range_from: Number(range?.[0] ?? 0),
			range_to: Number(range?.[1] ?? 1000000),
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
		error
	};
};
