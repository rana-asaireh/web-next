export const JOBS_API_LINKS = {
	CREATE_PUBLISH_JOB: '/jobs-management/job-post/publish',
	CREATE_DRAFT_JOB: '/jobs-management/job-post/draft',
	JOB_STATUS: '/jobs-management/job-post/job-status',
	JOBS_LIST: '/jobs-management/job-post',
	JOB_APPLICATIONS_LIST: '/jobs-management/applications',
	INVITE_CANDIDATES_TO_JOB: '/jobs-management/applications/invite',
	BULK_INVITE_CANDIDATES_TO_JOB: '/jobs-management/applications/bulk-invite',
	JOB_POST_OF_CANDIDATE: '/jobs-management/job-post/names?{query}',
	SUGGESTED_CANDIDATES_LIST: '/jobs-management/suggested-candidates',
	EDIT_PUBLISH_JOB: '/jobs-management/job-post/publish/{jobPostId}',
	EDIT_DRAFT_JOB: '/jobs-management/job-post/draft/{jobPostId}',
	EDIT_JOB: '/jobs-management/job-post/{id}',
	MOVE_TO_NEXT_STAGE: '/jobs-management/applications/{id}/move-to-next-stage',
	GET_JOB_BY_ID: '/jobs-management/job-post/{id}',
	GET_JOB_APPLICATION_BY_ID: '/jobs-management/applications/{id}',
	GET_PRE_OFFER_CHECKLIST_VALUES:
		'/jobs-management/Pre-offer/{id}/checklist/{stage}',
	GET_APPLICANT_BY_ID: '/settings/users/jobseeker',
	GET_PRE_OFFER_CHECKLISTS: '/jobs-management/Pre-offer/{id}/clone',
	SET_PRE_OFFER_CHECKLIST_VALUES:
		'/jobs-management/pre-offer/web/{id}/checklist',
	ACCEPT_REJECT_CHECKLIST: '/jobs-management/Pre-offer/{id}/action',
	GET_UNSAVED_CHANGES_DATA: '/jobs-management/job-post/draft/{id}',
	CLEAR_CHANGES: '/jobs-management/job-post/draft/{id}',
	JOB_POST_PUBLISHED: '/jobs-management/job-post/published',
	UPLOAD_CV: '/jobs-management/applications/upload-cv',
	ADMIN_BREAKDOWN: '/jobs-management/dashboard/admin-breakdown'
};

export const HIRING_PROCESS_API_LINKS = {
	CREATE_INTERVIEW: '/jobs-management/interview',
	INTERVIEW_HISTORY: '/jobs-management/interview',
	UPLOAD_OFFER: '/jobs-management/offers',
	PROCESS_LOGS: '/jobs-management/applications/{application-id}/process-logs',
	OFFERS_LIST: '/jobs-management/offers',
	SHARE_OFFER_WITH_CANDIDATE: '/jobs-management/offers/{offerId}',
	GET_TEAM_FEEDS: '/jobs-management/team-feeds',
	CREATE_TEAM_FEED: '/jobs-management/team-feeds',
	GET_RATINGS: '/jobs-management/ratings',
	CREATE_RATING: '/jobs-management/ratings',
	GET_DOCUMENTS: '/jobs-management/documents',
	DOWNLOAD_ALL_DOCUMENTS: '/jobs-management/documents/download'
};
