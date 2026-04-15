export const CAREER_FAIR_EVENTS_ROUTES = {
	LIST: '/career-fair-events',
	CREATE: '/career-fair-events/create',
	UPDATE: '/career-fair-events/update/[id]',
	DETAILS: '/career-fair-events/details/[id]',
	REGISTRATION: '/jobs/career-fair-event-registration/[id]'
};

export const CAREER_FAIR_EVENTS_DYNAMIC_ROUTES = [CAREER_FAIR_EVENTS_ROUTES.UPDATE, CAREER_FAIR_EVENTS_ROUTES.DETAILS];
