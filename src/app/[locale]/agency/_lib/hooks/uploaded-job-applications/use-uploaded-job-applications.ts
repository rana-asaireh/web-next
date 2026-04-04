import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {TranslationDetails} from '@bloovo/web-core/ui';
import {useLocale} from 'next-intl';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {IAgencyApplicants} from '@agency/_lib/models/shared-applications.interface';
import {
	IAgencyJobPostList,
	UploadedJobApplicationsReturns
} from '@agency/_lib/models/uploaded-job-applications.interface';

export const useUploadedJobApplications = (): UploadedJobApplicationsReturns => {
	const searchParams = useSearchParams();
	const locale = useLocale() as LANGUAGES_ABBREVIATION;
	const params = new URLSearchParams(searchParams);
	const queryString = params.toString();
	const jobId = params.get('jobId') || '';
	const agencyId = params.get('agencyId') || '';
	const {
		data: uploadedJobApplicationsData,
		isLoading,
		error: uploadedJobApplicationsError
	} = useKbFetch<IAgencyApplicants>({
		url: `${AGENCY_APIS.GET_UPLOADED_JOB_APPLICATIONS({jobId})}&${queryString}`
	});
	const {data: jobPostData} = useKbFetch<IAgencyJobPostList>({
		url: `${JOBS_API_LINKS.GET_JOB_DETAILS({jobId})}?agency=${agencyId}`
	});
	const {page, totalDocs, docs, totalPages} = uploadedJobApplicationsData || {};
	const title = getFieldTranslation({
		field: jobPostData,
		locale,
		translationKey: 'title' as keyof TranslationDetails
	});

	return {
		jobId,
		agencyId,
		isLoading,
		page,
		totalPages,
		totalDocs,
		uploadedJobApplications: docs,
		uploadedJobApplicationsError,
		title
	};
};
