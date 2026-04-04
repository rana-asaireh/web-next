import {
	IAgencyApplicationsListItemDataProps,
	IAgencyApplicationsListItemDataReturns
} from '@agency/_lib/models/shared-applications.interface';

export const generateAgencyApplicationsListItemData = ({
	jssi,
	application_reference_id,
	full_name,
	at,
	from,
	original_registration_form,
	current_stage,
	t,
	location
}: IAgencyApplicationsListItemDataProps): IAgencyApplicationsListItemDataReturns[] => {
	return [
		{
			label: t('ref_id'),
			value: jssi,
			valueColor: 'primary'
		},
		{
			label: t('application_id'),
			value: application_reference_id,
			valuePrefix: '#',
			valueColor: 'primary'
		},
		{
			value: full_name,
			valueColor: 'inherit',
			fontSize: '15px',
			fw: 500,
			name: 'full_name'
		},
		{
			value: location,
			valueColor: 'inherit',
			fontSize: '13px'
		},
		{
			label: t('uploaded_on'),
			value: at,
			valueColor: 'inherit'
		},
		{
			label: t('uploaded_by'),
			value: from,
			valueColor: 'primary',
			valueTextTransform: 'capitalize'
		},
		{
			value: original_registration_form,
			valueColor: 'inherit',
			fontSize: '13px',
			valueTextTransform: 'capitalize'
		},
		{
			label: t('current_stage'),
			value: current_stage,
			valueColor: 'primary',
			valueTextTransform: 'capitalize'
		}
	];
};
