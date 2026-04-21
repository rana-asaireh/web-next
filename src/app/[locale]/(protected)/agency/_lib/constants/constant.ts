import {IAgencyCandidateFieldsMap, IBulkCVFieldsMap} from '@agency/_lib/models/agency-shared-jobs.interface';

/**
 * Field mappings for bulk CV upload - English
 */
export const EXCEL_FIELDS_MAP_ENGLISH: IBulkCVFieldsMap = {
	first_name: 'First Name',
	last_name: 'Last Name',
	email: 'Email',
	mobile_number: 'Mobile Number',
	job_title: 'Job Title',
	sector_experience: 'Sector Experience',
	current_country_of_residence: 'Country of Residence',
	current_city_of_residence: 'City of Residence',
	gender: 'Gender',
	profile_picture: 'Profile Picture / Optional',
	cvs: 'Cvs (comma separated)',
	date_of_birth: 'Date of Birth',
	nationality: 'Nationality',
	highest_education: 'Highest Education',
	certificates: 'Certificates (comma separated) / Optional',
	years_of_experience: 'Years of Experience',
	last_month_salary: 'Last Month Salary',
	expected_monthly_salary: 'Expected Monthly Salary',
	availability: 'Availability',
	visa_status: 'Visa Status',
	visa_expiry_date: 'Visa Expiry Date / Optional',
	job_post: 'Job Post',
	expected_monthly_salary_percentage_range: 'Expected Monthly Salary Percentage Range',
	summary: 'Summary'
};

/**
 * Field mappings for bulk CV upload - Arabic
 */
export const EXCEL_FIELDS_MAP_ARABIC: IBulkCVFieldsMap = {
	first_name: 'الإسم الأوّل',
	last_name: 'الإسم الأخير',
	email: 'البريد الإلكتروني',
	mobile_number: 'رقم الجوّال',
	job_title: 'العنوان الوظيفي',
	sector_experience: 'الخبرة في القطاع',
	current_country_of_residence: 'بلد الإقامة الحالي',
	current_city_of_residence: 'مدينة الإقامة الحالية',
	gender: 'الجنس',
	profile_picture: 'الصورة الشخصية',
	cvs: 'السيرة الذاتية',
	date_of_birth: 'تاريخ الميلاد',
	nationality: 'الجنسية',
	highest_education: 'أعلى مستوى تعليمي',
	certificates: 'الشهادات',
	years_of_experience: 'عدد سنوات الخبرة',
	last_month_salary: 'راتب الشهر الماضي',
	expected_monthly_salary: 'الراتب الشهري المتوقع',
	availability: 'التوافر',
	visa_status: 'حالة التأشيرة',
	visa_expiry_date: 'تاريخ انتهاء التأشيرة / اختياري',
	job_post: 'الوظيفة',
	expected_monthly_salary_percentage_range: 'نسبة نطاق الراتب الشهري المتوقع',
	summary: 'الملخص'
};

/**
 * Field mappings for agency candidate - English
 */
export const EXCEL_AGENCY_CANDIDATE_FIELDS_MAP_ENGLISH: IAgencyCandidateFieldsMap = {
	first_name: 'First Name',
	last_name: 'Last Name',
	email: 'Email',
	mobile_number: 'Mobile Number',
	job_title: 'Job Title',
	gender: 'Gender',
	cv_link: 'Cv',
	nationality: 'Nationality',
	highest_education: 'Highest Education',
	years_of_experience: 'Years of Experience',
	job_post: 'Job Post',
	profile_picture: 'Profile Picture / Optional'
};

/**
 * Field mappings for agency candidate - Arabic
 */
export const EXCEL_AGENCY_CANDIDATE_FIELDS_MAP_ARABIC: IAgencyCandidateFieldsMap = {
	first_name: 'الإسم الأوّل',
	last_name: 'الإسم الأخير',
	email: 'البريد الإلكتروني',
	mobile_number: 'رقم الجوّال',
	job_title: 'العنوان الوظيفي',
	gender: 'الجنس',
	cv_link: 'السيرة الذاتية',
	nationality: 'الجنسية',
	highest_education: 'أعلى مستوى تعليمي',
	years_of_experience: 'عدد سنوات الخبرة',
	job_post: 'الوظيفة',
	profile_picture: 'الصورة الشخصية'
};
/**
 * Bulk upload sheet names
 */
export const BULK_UPLOAD_SHEET_NAME = 'CV Upload';
export const BULK_CANDIDATE_UPLOAD_SHEET_NAME = 'Candidate Upload';
export const SPISICAL_FIELD_KEYS = {
	JOB_POST: 'job_post',
	CVS: 'cvs',
	CERTIFICATE: 'certificates',
	DATE_OF_BIRTH: 'date_of_birth',
	AVAILABILITY: 'availability',
	VISA_EXPIRY_DATE: 'visa_expiry_date'
} as const;
export const APPLICATION_STATUS = {
	REJECTED: '0',
	ACCEPTED: '1',
	PENDING: '2',
	COMPLETED: '3'
};
export const AGENCY_SHARED_DOCUMENTS_TYPES = [
	'apng',
	'png',
	'avif',
	'jpg',
	'jpeg',
	'gif',
	'jfif',
	'pjpeg',
	'pjp',
	'png',
	'bmp',
	'cur',
	'tif',
	'tiff',
	'pdf',
	'xls',
	'xlsx',
	'doc',
	'docx',
	'csv',
	'webm',
	'mpg',
	'mp2',
	'mpeg',
	'mpe',
	'mpv',
	'ogg',
	'mp4',
	'm4p',
	'm4v',
	'avi',
	'wmv',
	'mov',
	'qt',
	'flv',
	'swf',
	'avchd'
];
