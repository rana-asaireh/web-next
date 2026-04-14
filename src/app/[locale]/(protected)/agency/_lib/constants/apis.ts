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
	UPDATE_SHARED_DOCUMENT: ({documentId}: {documentId: string}): string => `/agencies/documents/${documentId}`
};
