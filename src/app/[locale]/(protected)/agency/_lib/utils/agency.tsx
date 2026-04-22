import {IKbTab} from '@bloovo/web-core/ui';
import {SharedDocumentsList} from '@agency/_lib/components/shared-documents/shared-documents-list';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {SharedJobsDetails} from '@agency/_lib/components/shared-jobs/shared-jobs-details';
import {
	IAgencyApplicationsListItemDataProps,
	IAgencyApplicationsListItemDataReturns
} from '@agency/_lib/models/shared-applications.interface';
import {AgencyDataType, IGetAgencyDataParams} from '@agency/_lib/models/agency.interface';
import {IAgencyUserData} from '@users/_lib/models/user-data.interface';
import AgencyApplicationsList from '@agency/_lib/components/shared-applications/agency-applications-list';
import {AgencyEmployeeList} from '@agency/_lib/components/agency-employees/agency-employee-list';

export const getAgencyData = ({isAdminUser, agency, userFullData}: IGetAgencyDataParams): AgencyDataType => {
	if (isAdminUser) {
		return agency;
	}

	if (!userFullData) {
		return undefined;
	}

	const agencyUserData = userFullData as unknown as IAgencyUserData;

	return agencyUserData?.parent ?? userFullData;
};

export const getActiveTab = ({tabs, pathname}: {tabs: IKbTab[]; pathname: string}): string => {
	return tabs.find((tab) => pathname.includes(tab.value))?.value || tabs[0]?.value;
};
export const getAgencyTabs = ({t, agencyId}: {t: ITranslateFunction; agencyId: string}): IKbTab[] => {
	return [
		{
			label: t('shared_jobs_details'),
			value: '/shared-jobs',
			component: <SharedJobsDetails agencyId={agencyId} />
		},
		{
			label: t('pending_shared_applicants'),
			value: '/shared-pending-applications',
			component: <AgencyApplicationsList agencyId={agencyId} />
		},
		{
			label: t('completed_shared_applicants'),
			value: '/shared-applications/applications/completed'
		},
		{
			label: t('employees'),
			value: '/employees',
			component: <AgencyEmployeeList agencyId={agencyId} />
		},
		{
			label: t('shared_documents'),
			value: '/shared-documents',
			component: <SharedDocumentsList agencyId={agencyId} />
		}
	];
};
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
