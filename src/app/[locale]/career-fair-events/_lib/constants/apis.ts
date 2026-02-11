export const CAREER_FAIR_EVENTS_API_LINKS = {
	GET_ALL: '/career-fair-events',
	CREATE: '/career-fair-events',
	GET_BY_ID: (id: string): string => `/career-fair-events/${id}`,
	UPDATE: (id: string): string => `/career-fair-events/${id}`,
	DELETE: (id: string, restore = false): string => `/career-fair-events/${id}?_restore=${restore}`,
	DOWNLOAD_CAREER_FAIR_REPORT: '/career-fair-events/report'
};
