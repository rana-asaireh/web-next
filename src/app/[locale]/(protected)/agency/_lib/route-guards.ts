import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {AGENCY_ROUTES} from './constants/routes.constants';
import {isAllowedToAccessAgencyList} from '@agency/list/_guards/guard';
import {isAllowedToAccessAgencySharedDocuments} from '@agency/[agencyId]/shared-documents/_guards/guard';
import {isAllowedToAccessAgencyUploadedJobApplications} from '@agency/applications/_guards/guard';
import {isAllowedToAccessAgencySharedJobs} from '@agency/[agencyId]/shared-jobs/_guards/guard';
import {isAllowedToAccessAgencyUploadedAgencyCandidates} from '@agency/agency-candidates/_guards/guard';
import {isAllowedToAccessAgencyPendingSharedApplication} from '@agency/[agencyId]/shared-pending-applications/_guards/guard';
import {isAllowedToAccessAgencyEmployees} from '@agency/[agencyId]/employees/_guards/guard';

export const AGENCY_GUARDS: IGuards = {
	[AGENCY_ROUTES.AGENCY_LIST]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
		isAllowedToAccessAgencyList({user, websiteSettings}),
	[AGENCY_ROUTES.AGENCY_SHARED_DOCUMENTS]: (user: IUserFullData) => isAllowedToAccessAgencySharedDocuments({user}),
	[AGENCY_ROUTES.AGENCY_DETAILS_SHARED_JOBS]: (user: IUserFullData) => isAllowedToAccessAgencySharedJobs({user}),
	[AGENCY_ROUTES.UPLOADED_JOB_APPLICATION]: (user: IUserFullData) =>
		isAllowedToAccessAgencyUploadedJobApplications({user}),
	[AGENCY_ROUTES.UPLOADED_JOB_APPLICATION_AGENCY_CANDIDATES]: (user: IUserFullData) =>
		isAllowedToAccessAgencyUploadedAgencyCandidates({user}),
	[AGENCY_ROUTES.AGENCY_PENDING_APPLICATIONS]: (user: IUserFullData) =>
		isAllowedToAccessAgencyPendingSharedApplication({user}),
	[AGENCY_ROUTES.AGENCY_EMPLOYEES]: (user: IUserFullData) => isAllowedToAccessAgencyEmployees({user})
};
