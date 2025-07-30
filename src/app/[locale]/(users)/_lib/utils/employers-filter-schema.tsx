import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	IKbButton,
	IKbPrimaryFiltersSchema,
	IKbOption
} from '@bloovo/web-core/ui';
import {IconCircleCheck} from '@tabler/icons-react';

export const getActivationButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbButton => {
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
}): IKbPrimaryFiltersSchema[] => {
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
}): IKbOption[] => {
	return [
		{id: 'all', value: 'null', label: t('all')},
		{id: 'active', value: 'true', label: t('active')},
		{id: 'pending', value: 'false', label: t('pending')}
	];
};
