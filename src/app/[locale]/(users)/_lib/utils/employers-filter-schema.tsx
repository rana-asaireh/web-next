import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {ITranslateFunction} from '@core/models/translation.interface';
import {IJbPrimaryFiltersSchema} from '@core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import {IconCircleCheck} from '@tabler/icons-react';
import {IJbOption} from '@core/ui/components/models/input-base.interface';

export const getActivationButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbButton => {
	return {
		label: t('activate'),
		variant: 'linkOutline',
		leftSection: <IconCircleCheck size={15} />
	};
};

export const getEmployersFilterFormSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbPrimaryFiltersSchema[] => {
	return [
		{
			name: 'employerName',
			placeholder: t('enter'),
			inputType: INPUT_TYPE.TEXT,
			columnsSpan: {lg: 6},
			accordianLabel: 'employer_name'
		},
		{
			name: 'createdAt',
			placeholder: t('date'),
			inputType: INPUT_TYPE.DATE_PICKER,
			accordianLabel: 'employer_creation_date',
			type: 'range'
		}
	];
};

export const getEmployersStatusOptions = ({
	t
}: {
	t: ITranslateFunction;
}): IJbOption[] => {
	return [
		{id: 'all', value: 'null', label: t('all')},
		{id: 'active', value: 'true', label: t('active')},
		{id: 'pending', value: 'false', label: t('pending')}
	];
};
