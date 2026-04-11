export const ACTIVE_JOBS_AGEING = {
	ZERO_TO_TEN: '0-10',
	ELEVEN_TO_TWENTY: '11-20',
	TWENTY_ONE_TO_THIRTY: '21-30',
	THIRTY_PLUS: '30+'
};

export const ACTIVE_JOBS_AGEING_LEGEND_LABELS = [
	ACTIVE_JOBS_AGEING.ZERO_TO_TEN,
	ACTIVE_JOBS_AGEING.ELEVEN_TO_TWENTY,
	ACTIVE_JOBS_AGEING.TWENTY_ONE_TO_THIRTY,
	ACTIVE_JOBS_AGEING.THIRTY_PLUS
];
export const SEGMENTED_DATE_OPTIONS = {
	ALL: 'all',
	CUSTOM: 'custom',
	YEARLY: 'yearly',
	QUARTERLY: 'quarterly'
};

export const VACANCY_ANALYTICS_DETAILS_PAGE_LIMIT = '9';

export const TOP_KEYWORDS_EXCLUDED_SEARCH_PARAMS = [
	'timeFrame',
	'dateFrom',
	'dateTo',
	'yearly',
	'vacancy_analysis_type',
	'vacancy_analysis_year',
	'page',
	'category'
];

export const ACTIVITY_TRANSLATION_KEYS = [
	'applied',
	'reviewed',
	'shortlisted',
	'shared',
	'interview',
	'test',
	'selected',
	'under_offer',
	'hired',
	'on_boarding',
	'successful',
	'unsuccessful',
	'junk',
	'blacklisted',
	'moved_to',
	'joining_date',
	'is_set',
	'offer'
];

export const LOCATION_KEYS_MAP = {
	timeFrame: 'jobsByCountriesAndCitiesFilter',
	dateFrom: 'jobs_by_country_from',
	dateTo: 'jobs_by_country_to',
	yearly: 'jobs_by_country_year'
};
