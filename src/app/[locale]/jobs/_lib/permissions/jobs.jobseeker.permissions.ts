import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const JOBS_JOBSEEKER_PERMISSIONS = {
	canViewJobseekerAllJobsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => ({
		isVisible: !websiteSettings?.hide_jobs_from_candidate_side
	}),
	canViewJobseekerMyJobsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => ({
		isVisible: !websiteSettings?.hide_jobs_from_candidate_side
	}),
	canViewJobseekerReferredCandidatesPage: ({
		user,
		websiteSettings
	}: {
		user?: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => ({
		isVisible: !!(
			websiteSettings?.show_referred_candidates_from_candidate_side &&
			user?.is_internal
		)
	}),
	canViewJobseekerSuggestedJobsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => ({
		isVisible: websiteSettings?.show_job_suggestions
	})
};
