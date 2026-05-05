export const JOBS_API_LINKS = {
	CREATE_PUBLISH_JOB: '',
	CREATE_DRAFT_JOB: '',
	JOB_STATUS: '/job-post/statuses',
	JOB_TITLE: '/job-post/job-title',
	JOBS_LIST: '',
	JOB_APPLICATIONS_LIST: '',
	INVITE_CANDIDATES_TO_JOB: '',
	BULK_INVITE_CANDIDATES_TO_JOB: '',
	JOB_POST_OF_CANDIDATE: '',
	SUGGESTED_CANDIDATES_LIST: '',
	EDIT_PUBLISH_JOB: '',
	EDIT_DRAFT_JOB: '',
	EDIT_JOB: '',
	MOVE_TO_NEXT_STAGE: '',
	GET_JOB_BY_ID: '',
	GET_JOB_DETAILS: ({jobId}: {jobId: string}): string => `/job-post/${jobId}/details`,
	GET_JOB_APPLICATION_BY_ID: '',
	GET_PRE_OFFER_CHECKLIST_VALUES: '',
	GET_APPLICANT_BY_ID: '',
	GET_PRE_OFFER_CHECKLISTS: '',
	SET_PRE_OFFER_CHECKLIST_VALUES: '',
	ACCEPT_REJECT_CHECKLIST: '',
	GET_UNSAVED_CHANGES_DATA: '',
	CLEAR_CHANGES: '',
	JOB_POST_PUBLISHED: '',
	UPLOAD_CV: '',
	ADMIN_BREAKDOWN: '',
	PUBLIC_JOBS_LIST_BASE: '/job-post/search',
	PUBLIC_JOBS_LIST: '/job-post/search?public_jobs=true',
	REFER_CANDIDATE: '/job-post/refer-candidate',
	SHARE_VIA_EMAIL: '/job-post/share-via-email',
	REFERRAL_RELATIONSHIP: ({type = 'job_seeker'}: {type?: string} = {}): string =>
		`/job-post/referral-relationship?type=${type}&limit=10&sort=job_seeker:Aasc`
};

export const HIRING_PROCESS_API_LINKS = {
	CREATE_INTERVIEW: '',
	INTERVIEW_HISTORY: '',
	UPLOAD_OFFER: '',
	PROCESS_LOGS: '/job-applications/{application-id}/application-process-logs',
	DOWNLOAD_PROCESS_LOGS: '/job-applications/application-process-logs-download',
	OFFERS_LIST: '',
	SHARE_OFFER_WITH_CANDIDATE: '',
	GET_TEAM_FEEDS: '',
	CREATE_TEAM_FEED: '',
	GET_RATINGS: '',
	CREATE_RATING: '',
	GET_DOCUMENTS: '',
	DOWNLOAD_ALL_DOCUMENTS: ''
};
export const JOB_TEMPLATES_APIS = {
	GET_JOB_TEMPLATES_LIST: '/job-templates',
	DELETE_JOB_TEMPLATES_LIST: ({
		jobTemplateId: jobTemplateId,
		isRestore
	}: {
		jobTemplateId: string;
		isRestore?: boolean;
	}): string => `/job-templates/${jobTemplateId}?_restore=${isRestore}`,
	GET_ORGANIZATIONS_LIST: '/org-structures/current-user?populate=false',
	GET_JOB_TEMPLATES_ORG_TEMPLATE: ({orgStructureId}: {orgStructureId: string}): string =>
		`/job-templates/bulk-job-template-download?org_structure=${orgStructureId}`,
	UPLOAD_JOB_TEMPLATE: '/job-templates/bulk-job-template-upload',
	GET_BY_ID: (id: string): string => `/job-templates/${id}`,
	CREATE: '/job-templates',
	UPDATE: (id: string): string => `/job-templates/${id}`,
	JOB_CODE_SUGGESTIONS: '/job-templates/job-code-suggestion'
};

export const APPLICATION_STAGES_API_LINKS = {
	GET_STAGE_TEMPLATES: '/stage-templates',
	GET_STAGE_TEMPLATE_BY_ID: (templateId: string): string => `/stage-templates/${templateId}`,
	GET_APPLICATION_STAGES_FOR_JOB_POST: '/application-stages/for-job-post',
	GET_STAGE_TEMPLATE_APPLICATION_STAGES: ({
		templateId,
		limit = 10,
		sort = 'order:asc'
	}: {
		templateId: string;
		limit?: number;
		sort?: string;
	}): string => {
		const params = new URLSearchParams({
			template: templateId,
			limit: String(limit),
			sort
		});

		return `/application-stages?${params.toString()}`;
	}
};
