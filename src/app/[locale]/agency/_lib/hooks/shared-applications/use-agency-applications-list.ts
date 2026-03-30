import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {
	IApplicantsElasticResponse,
	IUseAgencyApplicationsListProps,
	IUseAgencyApplicationsListReturn
} from '@agency/_lib/models/shared-applications.interface';
import {useSearchParams} from 'next/navigation';
import {SHARED_APPLICANTS_STATUS} from '@agency/_lib/constants/constant';

/**
 * Hook for fetching and managing agency applications list data.
 * Handles both shared applications and uploaded CVs based on jobId presence.
 *
 * @param {IUseAgencyApplicationsListProps} props - Hook configuration
 * @returns {IUseAgencyApplicationsListReturn} Object containing applications data and actions
 */
const useAgencyApplicationsList = ({agencyId}: IUseAgencyApplicationsListProps): IUseAgencyApplicationsListReturn => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const {data, isLoading} = useKbFetch<IApplicantsElasticResponse>({
		url: `${AGENCY_APIS.GET_SHARED_APPLICATIONS({agencyId, checklist_status: SHARED_APPLICANTS_STATUS.PENDING})}&${queryString}`,
		shouldHitApi: !!agencyId
	});

	const applicationList = data;
	const page = applicationList?.page || 1;
	const totalPages = applicationList?.totalPages || 1;

	return {
		applicationList,
		isLoading,
		page,
		totalPages
	};
};

export default useAgencyApplicationsList;
