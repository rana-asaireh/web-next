export const AGENCY_APIS = {
	SEARCH: ({queryString}: {queryString?: string} = {}): string =>
		`/agencies/search${queryString ? `?${queryString}` : ''}`,
	GET_ALL: '/agencies/search',
	GET_BY_ID: ({agencyId}: {agencyId: string}): string => `/agencies/${agencyId}`,
	CREATE: '/agencies',
	UPDATE: ({agencyId}: {agencyId: string}): string => `/agencies/${agencyId}`,
	DELETE: ({agencyId, isRestore = false}: {agencyId: string; isRestore?: boolean}): string =>
		`/agencies/${agencyId}${isRestore ? '?_restore=true' : ''}`,
	GET_AGENCY_STATISTICS: ({agencyId}: {agencyId: string}): string => `/agencies/statistics?id=${agencyId}`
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
