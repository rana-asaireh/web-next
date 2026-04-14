export const COMPANY_APIS = {
	LIST: ({queryString}: {queryString?: string}): string => `/clients${queryString ? `?${queryString}` : ''}`,
	CREATE: '/clients',
	UPDATE: ({companyId}: {companyId: string}): string => `/clients/${companyId}`,
	DELETE: ({companyId, isRestore}: {companyId: string; isRestore: boolean}): string =>
		`/clients/${companyId}?_restore=${isRestore}`
};
