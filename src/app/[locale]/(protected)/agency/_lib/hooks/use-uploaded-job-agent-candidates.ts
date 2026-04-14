import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IAgencyJobPost,
	IUploadedJobAgentCandidatesList,
	IUploadedJobAgentCandidatesReturns
} from '@agency/_lib/models/uploaded-job-applications.interface';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';

export const useUploadedJobAgentCandidates = (): IUploadedJobAgentCandidatesReturns => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	const queryString = params.toString();
	const jobId = params.get('jobId') || '';
	const agencyId = params.get('agencyId') || '';
	const {
		data: jobAgencyCandidateData,
		isLoading,
		error: jobAgencyCandidateError
	} = useKbFetch<IUploadedJobAgentCandidatesList>({
		url: `${AGENCY_APIS.GET_AGENCY_CANDIDATES({jobId})}&${queryString}`
	});
	const {data: jobPostData} = useKbFetch<IAgencyJobPost>({
		url: `${JOBS_API_LINKS.GET_JOB_DETAILS({jobId})}?agency=${agencyId}`
	});

	const {page, totalPages, totalDocs, docs} = jobAgencyCandidateData || {};

	return {
		jobId,
		agencyId,
		title: jobPostData?.basic_details?.title || '',
		jobAgencyCandidateList: docs || [],
		page,
		totalPages,
		totalDocs,
		jobAgencyCandidateError,
		isLoading
	};
};
