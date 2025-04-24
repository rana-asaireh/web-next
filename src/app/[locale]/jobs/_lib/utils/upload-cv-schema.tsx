import {
	FILE_INPUT_TYPE,
	FILE_UPLOAD_CATEGORY,
	INPUT_TYPE
} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {LOOKUP_LINKS} from '@core/ui/components/jb-inputs/jb-lookup/constants/api';
import {MIME_TYPES} from '@mantine/dropzone';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {
	EXPERIENCE_LIMIT,
	SALARY_LIMIT,
	MIN_SALARY_LIMIT,
	VALIDATION_RULES
} from '@/core/constants/validations.constant';

export const getUploadCvMainInformationSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'jobseeker.firstName',
			label: t('first_name'),
			placeholder: t('enter'),
			validations: [
				{
					rule: 'required'
				}
			],
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'jobseeker.lastName',
			label: t('last_name'),
			placeholder: t('enter'),
			validations: [
				{
					rule: 'required'
				}
			],
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'jobseeker.email',
			valuePath: 'jobseeker.email',
			label: t('email'),
			placeholder: t('enter'),
			validations: [
				{
					rule: 'required'
				},
				{rule: 'email'}
			],
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.PHONE,
			name: 'jobseeker.mobileNumber',
			label: t('phone_number'),
			placeholder: t('enter'),
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'jobseeker.sectorExperience',
			label: t('sector'),
			placeholder: t('select'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.SECTORS,
				type: 'Jobseeker'
			},
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.DATE_PICKER,
			name: 'jobseeker.dateOfBirth',
			label: t('date_of_birth'),
			placeholder: t('enter'),
			validations: [
				{
					rule: 'ageGreaterThan',
					message: t('age_validation')
				}
			],
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'jobseeker.gender',
			label: t('gender'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.GENDERS,
				type: 'Jobseeker'
			},
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'jobseeker.nationality',
			label: t('nationality'),
			placeholder: t('select'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.COUNTRIES,
				type: 'Jobseeker'
			},
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'jobseeker.currentCountryOfResidence',
			label: t('jobseeker_country'),
			placeholder: t('select'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.COUNTRIES,
				type: 'Jobseeker'
			},
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'jobseeker.currentCityOfResidence',
			label: t('jobseeker_city'),
			placeholder: t('select'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.CITIES,
				dependentKey: 'jobseeker.currentCountryOfResidence',
				dependentPreferredKey: 'country',
				type: 'Jobseeker'
			},
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'jobseeker.highestEducation',
			label: t('highest_Education'),
			placeholder: t('select'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.EDUCATIONAL_LEVELS,
				type: 'Jobseeker'
			},
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.NUMBER,
			name: 'jobseeker.yearsOfExperience',
			label: t('years_of_experience'),
			placeholder: t('enter'),
			min: 0,
			max: EXPERIENCE_LIMIT,
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.NUMBER,
			name: 'jobseeker.expectedMonthSalary',
			label: t('expected_monthly_salary'),
			placeholder: t('enter'),
			min: MIN_SALARY_LIMIT,
			max: SALARY_LIMIT,
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'jobseeker.visaStatus',
			label: t('visa_status'),
			placeholder: t('select'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.VISA_STATUSES,
				type: 'Jobseeker'
			},
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.TEXT_AREA,
			name: 'jobseeker.about',
			label: t('about'),
			placeholder: t('about_placeholder'),
			validations: [{rule: 'max', value: 1000}],
			minRows: 5,
			maxCharacter: 1000,
			showCounter: true,
			columnsSpan: 12
		}
	];
};

export const getUploadCvMediaSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.FILE_UPLOAD,
			name: 'jobseeker.profilePicture',
			label: t('profile_picture'),
			placeholder: t('profile_picture'),
			fileInputType: FILE_INPUT_TYPE.DROPZONE,
			fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
			dropzoneProps: {
				maxSize: 3
			},
			accept: [MIME_TYPES.png, MIME_TYPES.jpeg],
			columnsSpan: {md: 6}
		},
		{
			inputType: INPUT_TYPE.FILE_UPLOAD,
			name: 'jobseeker.cv',
			label: t('cv'),
			placeholder: t('cv'),
			fileInputType: FILE_INPUT_TYPE.DROPZONE,
			fileUploadCategory: FILE_UPLOAD_CATEGORY.CV,
			dropzoneProps: {
				maxSize: 3
			},
			accept: [MIME_TYPES.pdf],
			columnsSpan: {md: 6}
		}
	];
};
export const getUploadCvCertificateSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			label: t('course_title'),
			name: 'courseTitle',
			placeholder: t('enter'),
			validations: [
				{
					rule: 'required'
				}
			],
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			label: t('country'),
			name: 'country',
			placeholder: t('select'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.COUNTRIES,
				type: 'Jobseeker'
			},
			validations: [
				{
					rule: 'required'
				}
			],
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'city',
			label: t('city'),
			placeholder: t('select'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.CITIES,
				dependentKey: 'country',
				type: 'Jobseeker'
			},
			validations: [
				{
					rule: 'required'
				}
			],
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.DATE_PICKER,
			name: 'startDate',
			label: t('start_date'),
			validations: [
				{rule: 'required'},
				{
					rule: 'dateEarlierThan',
					message: t('field_must_be_less_than', {
						field: t('start_date'),
						value: ''
					}),
					matchField: 'endDate',
					isWithValue: true
				}
			],
			maxDate: new Date(),
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.DATE_PICKER,
			name: 'endDate',
			label: t('end_date'),
			maxDate: new Date(),
			validations: [
				{rule: VALIDATION_RULES.REQUIRED},
				{
					rule: 'dateLaterThan',
					message: t('field_must_be_more_than', {
						field: t('end_date')
					}),
					matchField: 'startDate',
					isWithValue: true
				},
				{
					rule: 'dateLaterThan',
					message: t('min_date_diff'),
					matchField: 'startDate',
					minValueGap: {
						value: 6,
						type: 'days'
					}
				}
			],
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.FILE_UPLOAD,
			name: 'certificate',
			label: t('certificate'),
			uploadFileLabel: t('certificate'),
			fileInputType: FILE_INPUT_TYPE.DROPZONE,
			fileUploadCategory: FILE_UPLOAD_CATEGORY.DOCUMENT,
			dropzoneProps: {
				maxSize: 3
			},
			accept: [MIME_TYPES.pdf],
			validations: [{rule: 'required'}],
			columnsSpan: {md: 6.1, lg: 4.1}
		}
	];
};
