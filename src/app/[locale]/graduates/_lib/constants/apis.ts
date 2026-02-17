export const COMPANY_APIS = {
	SEARCH: ({queryString}: {queryString?: string}): string =>
		`/graduates/companies/search${queryString ? `?${queryString}` : ''}`,
	CREATE: '/graduates/companies',
	UPDATE: ({companyId}: {companyId: string}): string => `/graduates/companies/${companyId}`,
	DELETE: ({companyId, isRestore}: {companyId: string; isRestore: boolean}): string =>
		`/graduates/companies/${companyId}?isRestore=${isRestore}`
};
