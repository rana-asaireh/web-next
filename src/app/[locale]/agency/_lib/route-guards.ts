import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {AGENCY_ROUTES} from './constants/routes.constants';
import {isAllowedToAccessAgencyList} from '@agency/list/_guards/guard';
import {isAllowedToAccessAgencyUploadedAgencyCandidates} from '@agency/uploaded-job-applications/agency-candidates/_guards/guard';
import {isAllowedToAccessAgencyUploadedJobApplications} from '@agency/uploaded-job-applications/applications/_guards/guard';
import {isAllowedToAccessAgencySharedJobs} from '@agency/[agencyId]/shared-jobs/_guards/guard';

export const AGENCY_GUARDS: IGuards = {
	[AGENCY_ROUTES.AGENCY_LIST]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
		isAllowedToAccessAgencyList({user, websiteSettings}),
	[AGENCY_ROUTES.AGENCY_DETAILS_SHARED_JOBS]: (user: IUserFullData) => isAllowedToAccessAgencySharedJobs({user}),
	[AGENCY_ROUTES.UPLOADED_JOB_APPLICATION]: (user: IUserFullData) =>
		isAllowedToAccessAgencyUploadedJobApplications({user}),
	[AGENCY_ROUTES.UPLOADED_JOB_APPLICATION_AGENCY_CANDIDATES]: (user: IUserFullData) =>
		isAllowedToAccessAgencyUploadedAgencyCandidates({user})
};
