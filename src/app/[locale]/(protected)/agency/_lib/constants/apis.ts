export const AGENCY_APIS = {
	SEARCH: ({queryString}: {queryString?: string} = {}): string =>
		`/agencies/search${queryString ? `?${queryString}` : ''}`,
	GET_ALL: '/agencies/search',
	GET_BY_ID: ({agencyId}: {agencyId: string}): string => `/agencies/${agencyId}`,
	CREATE: '/agencies',
	UPDATE: ({agencyId}: {agencyId: string}): string => `/agencies/${agencyId}`,
	DELETE: ({agencyId, isRestore = false}: {agencyId: string; isRestore?: boolean}): string =>
		`/agencies/${agencyId}${isRestore ? '?_restore=true' : ''}`,
	GET_AGENCY_STATISTICS: ({agencyId}: {agencyId: string}): string => `/agencies/statistics?id=${agencyId}`,
	GET_SHARED_DOCUMENTS: ({agencyId}: {agencyId: string}): string => `/agencies/${agencyId}/documents`,
	DELETE_SHARED_DOCUMENT: ({agencyId, documentId}: {agencyId: string; documentId: string}): string =>
		`/agencies/${agencyId}/documents/${documentId}`,
	CREATE_SHARED_DOCUMENT: `/agencies/documents`,
	UPDATE_SHARED_DOCUMENT: ({documentId}: {documentId: string}): string => `/agencies/documents/${documentId}`,
	GET_SHEARED_JOBS: ({agencyId}: {agencyId: string}): string => `/agencies/shared-jobs?agency=${agencyId}`,
	// Bulk CV operations
	BULK_CVS_TEMPLATE: '/agencies/bulk-cvs-template',
	BULK_CANDIDATE_TEMPLATE: '/agencies/bulk-candidate-template',
	VALIDATE_BULK_CVS: '/agencies/bulk-cvs-upload',
	VALIDATE_BULK_CANDIDATE: '/agencies/bulk-candidate-upload',
	// Apply to job
	ADD_CANDIDATE: '/agencies/add-candidate',
	APPLY_TO_JOB: '/agencies/apply-to-job',
	FIELD_CUSTOMIZATION: '/field-customization/fields-visibility?type=upload_cv',
	GET_UPLOADED_JOB_APPLICATIONS: ({jobId}: {jobId: string}): string =>
		`/agencies/uploaded-job-applications?job_post=${jobId}&sort=application_date`,
	GET_AGENCY_CANDIDATES: ({jobId}: {jobId: string}): string =>
		`/agencies/agency-candidates/${jobId}?sort=created_at%253A-1`,
	DELETE_AGENCY_CANDIDATES: ({candidateId}: {candidateId?: string}): string =>
		`/agencies/remove-agency-candidate/${candidateId}`,
	GET_SHARED_APPLICATIONS: ({checklist_status, agencyId}: {checklist_status: string; agencyId: string}): string =>
		`/agencies/shared-applications?checklist_status=${checklist_status}&agency=${agencyId}`,
	GET_UPLOADED_APPLICATIONS: '/agencies/uploaded-job-applications'
};

export const AGENCY_EMPLOYEE_APIS = {
	SEARCH: ({queryString}: {queryString?: string} = {}): string =>
		`/agencies/employees${queryString ? `?${queryString}` : ''}`,
	GET_AGENCY_EMPLOYEE_APIS: '/agencies/employees',
	CREATE: '/agencies/employees',
	UPDATE: ({employeeId}: {employeeId: string}): string => `/agencies/employees/${employeeId}`,
	DELETE: ({employeeId, isRestore = false}: {employeeId: string; isRestore?: boolean}): string =>
		`/agencies/employees/${employeeId}${isRestore ? '?_restore=true' : ''}`
};
