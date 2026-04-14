import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {useSearchParams} from 'next/navigation';
import {ISharedJobsList, ISharedJobsReturn} from '@agency/_lib/models/agency-shared-jobs.interface';
import {useTransition} from 'react';
import {kbFetch} from '@bloovo/web-core/utils';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {FILES_ROUTES} from '@files/_lib/constants/routes.constants';

export const useSharedJobsDetails = ({agencyId}: {agencyId: string}): ISharedJobsReturn => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();
	const {settings: websiteSettings} = useWebsiteSettings();
	const [isDownloadingSharedJobsTemplate, startTransition] = useTransition();
	const isAgencyCandidateProtectedWorkFlow = websiteSettings?.apply_new_agency_work_flow ?? false;
	const {
		data: sharedJobsData,
		isLoading,
		error: sharedJobsError
	} = useKbFetch<ISharedJobsList>({
		url: `${AGENCY_APIS.GET_SHEARED_JOBS({agencyId})}&${queryString}`
	});
	/**
	 * Downloads the bulk CV template based on workflow type
	 */
	const downloadBulkCvTemplate = async () => {
		startTransition(async () => {
			const apiUrl = isAgencyCandidateProtectedWorkFlow
				? AGENCY_APIS.BULK_CANDIDATE_TEMPLATE
				: AGENCY_APIS.BULK_CVS_TEMPLATE;
			const {file_key} = await kbFetch<{file_key: string}>(apiUrl);
			if (file_key) {
				const documentRoute = getRouteWithLocale({
					route: `${FILES_ROUTES.DOWNLOAD}?fileKey=${file_key}`
				});
				window.open(documentRoute, '_blank', 'noopener,noreferrer');
			}
		});
	};

	return {sharedJobsData, isLoading, sharedJobsError, downloadBulkCvTemplate, isDownloadingSharedJobsTemplate};
};
