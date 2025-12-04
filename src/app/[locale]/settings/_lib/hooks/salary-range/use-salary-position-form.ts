import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {useSalaryRangeActions} from '@settings/_lib/hooks/salary-range/use-salary-range-actions';
import {ActionsType} from '@users/_lib/models/users-group/users-group.types';
import {ISalaryRange} from '@settings/_lib/models/offer-settings/salary-range.interface';

interface IUseSalaryPositionFormProps {
	title: string;
	submitLabel: string;
	onSubmit: (data: FieldValues) => Promise<void>;
	isSubmittingLoading: boolean;
}

export const useSalaryPositionForm = ({
	selectedSalaryRange,
	onClosePositionModal
}: {
	selectedSalaryRange?: ISalaryRange;
	onClosePositionModal: () => void;
}): IUseSalaryPositionFormProps => {
	const t = useTranslations();
	const {onSubmit: createPosition, isSubmittingSalaryRange: isLoadingCreatePosition} = useSalaryRangeActions({
		closeModal: onClosePositionModal
	});

	const title = t('settings.offer_settings.add_salary_position');

	const onSubmit = async (data: FieldValues) => {
		const {_id, units, range_from, range_to} = selectedSalaryRange || {};

		const formValue = {
			salary_position: {
				...data,
				_id
			},
			units: units?.map((unit) => unit._id),
			range_from,
			range_to,
			_id
		};
		await createPosition({formValue, actionType: 'create_position' as ActionsType});
	};

	return {
		title,
		submitLabel: t('general.create'),
		onSubmit,
		isSubmittingLoading: isLoadingCreatePosition
	};
};
