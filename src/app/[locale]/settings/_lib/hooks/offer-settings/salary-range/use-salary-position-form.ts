import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {useSalaryRangeActions} from '@settings/_lib/hooks/offer-settings/salary-range/use-salary-range-actions';
import {ActionsType} from '@users/_lib/models/users-group/users-group.types';
import {ISalaryRange, IUseSalaryPositionFormProps} from '@settings/_lib/models/offer-settings/salary-range.interface';

export const useSalaryPositionForm = ({
	selectedSalaryRange,
	onClosePositionModal
}: {
	selectedSalaryRange?: ISalaryRange;
	onClosePositionModal: () => void;
}): IUseSalaryPositionFormProps => {
	const t = useTranslations('salary_range');
	const {
		onSubmit: createPosition,
		isSubmittingSalaryRange: isLoadingCreatePosition,
		error,
		resetErrors
	} = useSalaryRangeActions({
		closeModal: onClosePositionModal
	});

	const onSubmit = async (data: FieldValues) => {
		const {_id, units, range_from, range_to} = selectedSalaryRange || {};
		const {name, min, max, average} = data || {};
		const formValue = {
			salary_position: {
				name,
				min: min === '' ? undefined : min,
				max: max === '' ? undefined : max,
				average: average === '' ? undefined : average,
				_id
			},
			units: units?.map(({_id}) => _id),
			range_from,
			range_to,
			_id
		};
		await createPosition({formValue, actionType: 'createPosition' as ActionsType});
	};

	return {
		title: t('edit_salary_position'),
		submitLabel: t('ok'),
		onSubmit,
		isSubmittingLoading: isLoadingCreatePosition,
		error,
		resetErrors
	};
};
