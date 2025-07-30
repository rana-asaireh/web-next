import {
	INPUT_TYPE,
	EXPERIENCE_LIMIT,
	MIN_SALARY_LIMIT,
	SALARY_LIMIT,
	FILE_INPUT_TYPE,
	FILE_UPLOAD_CATEGORY
} from '@bloovo/web-core/constants';
import {LOOKUP_LINKS} from '@bloovo/web-core/inputs';
import {ITranslateFunction, UserType} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {MIME_TYPES} from '@mantine/dropzone';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getUploadCvMainInformationSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType: UserType;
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
				type: lookupType
			},
			columnsSpan: {md: 6, lg: 4},
			SWRConfig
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
				type: lookupType
			},
			columnsSpan: {md: 6, lg: 4},
			SWRConfig
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'jobseeker.nationality',
			label: t('nationality'),
			placeholder: t('select'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.COUNTRIES,
				type: lookupType
			},
			columnsSpan: {md: 6, lg: 4},
			SWRConfig
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'jobseeker.currentCountryOfResidence',
			label: t('jobseeker_country'),
			placeholder: t('select'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.COUNTRIES,
				type: lookupType
			},
			columnsSpan: {md: 6, lg: 4},
			SWRConfig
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
				type: lookupType
			},
			columnsSpan: {md: 6, lg: 4},
			SWRConfig
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'jobseeker.highestEducation',
			label: t('highest_Education'),
			placeholder: t('select'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.EDUCATIONAL_LEVELS,
				type: lookupType
			},
			columnsSpan: {md: 6, lg: 4},
			SWRConfig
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
				type: lookupType
			},
			columnsSpan: {md: 6, lg: 4},
			SWRConfig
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
			uploadFileLabel: t('profile_picture'),
			placeholder: t('profile_picture'),
			fileInputType: FILE_INPUT_TYPE.DROPZONE,
			fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
			dropzoneProps: {
				maxSize: 3
			},
			accept: [MIME_TYPES.png, MIME_TYPES.jpeg],
			columnsSpan: {md: 6},
			multiple: false
		},
		{
			inputType: INPUT_TYPE.FILE_UPLOAD,
			name: 'jobseeker.cv',
			label: t('cv'),
			uploadFileLabel: t('cv'),
			placeholder: t('cv'),
			fileInputType: FILE_INPUT_TYPE.DROPZONE,
			fileUploadCategory: FILE_UPLOAD_CATEGORY.CV,
			dropzoneProps: {
				maxSize: 3
			},
			validations: [
				{
					rule: 'required'
				}
			],
			accept: [MIME_TYPES.pdf],
			columnsSpan: {md: 6},
			multiple: false
		}
	];
};
