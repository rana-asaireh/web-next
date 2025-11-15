export enum InputBuilderTypes {
	TEXT_INPUT = 'text_input',
	FREE_TEXT = 'free_text',
	MULTIPLE_CHOICES = 'multiple_choices',
	SINGLE_CHOICES = 'single_choices',
	DROPDOWN_VALUES = 'dropdown_values',
	DROPDOWN_LIST = 'dropdown_list',
	UPLOAD = 'upload',
	DATE = 'date',
	PHONE = 'phone',
	TIME_PICKER = 'timePicker',
	EDITOR = 'editor'
}

export enum DROPDOWN_VALUES_INPUTS {
	SECTORS = 'sectors',
	FUNCTIONAL_AREAS = 'functionalAreas',
	COUNTRIES = 'countries',
	CITIES = 'cities',
	UNIVERSITIES = 'universities',
	EDUCATION_LEVELS = 'educationLevels',
	STUDY_MAJORS = 'studyMajors',
	EXPERIENCE_LEVELS = 'experienceLevels',
	GENDERS = 'genders',
	MARITAL_STATUSES = 'maritalStatuses',
	VISA_STATUSES = 'visaStatuses',
	SKILLS = 'skills',
	HIRING_TYPES = 'hiringTypes',
	LOCATIONS = 'locations',
	HIRING_SOURCES = 'hiringSources',
	LANGUAGES = 'languages',
	DEPARTMENTS = 'departments',
	NOTICE_PERIODS = 'noticePeriods',
	EXPECTED_MONTHLY_SALARY_PERCENTAGE_RANGES = 'expectedMonthlySalaryPercentageRanges',
	CURRENCIES = 'currencies'
}

export const INPUT_BUILDER_UPLOAD_ACCEPTED_FILES = [
	'Xlsx',
	'Xls',
	'Pdf',
	'Docx',
	'Doc',
	'Images',
	'Videos'
];
