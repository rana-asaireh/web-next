import {useTranslations} from 'next-intl';
import {ISalaryRange} from '@settings/_lib/models/offer-settings/salary-range.interface';
import {useSalaryRangeActions} from '@settings/_lib/hooks/salary-range/use-salary-range-actions';
import {FieldValues} from 'react-hook-form';
interface IUseSalaryRangeFormProps {
	selectedSalaryRange?: ISalaryRange;
	closeModal: () => void;
}
export const useSalaryRangeForm = ({
	selectedSalaryRange,
	closeModal
}: IUseSalaryRangeFormProps): {
	modalTitle: string;
	submitLabel: string;
	onSubmit: (data: FieldValues) => Promise<void>;
	isSubmittingSalaryRange: boolean;
} => {
	const t = useTranslations('salary_range');
	const isEdit = Boolean(selectedSalaryRange);
	const {onSubmit: submitForm, isSubmittingSalaryRange} = useSalaryRangeActions({closeModal});
	const onSubmit = async (data: FieldValues) => {
		const {range, ...rest} = data;
		const formValue = {
			units: Object.values(rest).filter((v) => v !== null && v !== undefined && v !== ''),
			range_from: Number(range?.[0] || 0),
			range_to: Number(range?.[1] || 1000000)
		} as FieldValues;
		await submitForm({
			formValue,
			actionType: isEdit ? 'update' : 'create'
		});
	};

	return {
		submitLabel: isEdit ? t('update') : t('create'),
		modalTitle: isEdit ? t('create_salary_range') : t('update_salary_range'),
		onSubmit,
		isSubmittingSalaryRange
	};
};
