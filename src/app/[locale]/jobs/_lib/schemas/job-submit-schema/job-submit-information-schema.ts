/* eslint-disable max-lines */
import {
	INPUT_TYPE,
	MAXIMUM_VACANCY,
	EXPERIENCE_LIMIT,
	VALIDATION_RULES,
	MIN_SALARY_LIMIT,
	SALARY_LIMIT
} from '@bloovo/web-core/constants';
import {LOOKUP_LINKS} from '@bloovo/web-core/inputs';
import {ITranslateFunction, UserType} from '@bloovo/web-core/models';
import {KbFieldWithCheckbox} from '@bloovo/web-core/ui';
import {IJobSubmitSchema} from '@jobs/_lib/models/job-submit-schema.type';
import JobTemplateDropdown from '@settings/_lib/components/job-templates/job-template-dropdown/job-template-dropdown';
import {JOB_TEMPLATES_LINKS} from '@settings/_lib/constants/api';
import dayjs from 'dayjs';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

const todayDate = dayjs(new Date()).toDate();
const tomorrowDate = dayjs(new Date()).add(1, 'day').toDate();
export const getJobInformationSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType: UserType;
}): IJobSubmitSchema => {
	return {
		title: t('job_information'),
		fields: [
			{
				name: 'jobTemplate',
				label: t('job_template_name'),
				inputType: INPUT_TYPE.SELECT,
				SWRConfig,
				columnsSpan: {lg: 6},
				component: JobTemplateDropdown,
				// Updated to match the new fetchByApi implementation; will be revised again during page refactor
				fetchByApi: {
					api: `${JOB_TEMPLATES_LINKS.JOB_TEMPLATES_LIST}?recordStatus=active`
				}
			},
			{
				name: 'jobInformation.jobTitle',
				label: t('job_title'),
				inputType: INPUT_TYPE.TEXT,
				columnsSpan: {lg: 6},
				valuePath: 'jobInformation.jobTitle',
				validations: [{rule: 'required'}]
			},
			{
				name: 'jobInformation.country',
				label: t('country'),
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				valuePath: 'jobInformation.country',
				options: [],
				lookup: {
					key: LOOKUP_LINKS.COUNTRIES,
					type: lookupType
				},
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}]
			},
			{
				name: 'jobInformation.city',
				label: t('city'),
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				valuePath: 'jobInformation.city',
				options: [],
				lookup: {
					key: LOOKUP_LINKS.CITIES,
					dependentKey: 'jobInformation.country',
					type: lookupType
				},
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}]
			},
			{
				name: 'jobInformation.jobType',
				label: t('job_type'),
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				valuePath: 'jobInformation.jobType',
				columnsSpan: {lg: 6},
				lookup: {
					key: LOOKUP_LINKS.JOB_TYPES,
					type: lookupType
				},
				validations: [{rule: 'required'}]
			},
			{
				name: 'jobInformation.sector',
				label: t('sector'),
				valuePath: 'jobInformation.sector',
				options: [],
				columnsSpan: {lg: 6},
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				lookup: {
					key: LOOKUP_LINKS.SECTORS,
					type: lookupType
				}
			},
			{
				name: 'jobInformation.functionalArea',
				valuePath: 'jobInformation.functionalArea',
				label: t('functional_area'),
				options: [],
				columnsSpan: {lg: 6},
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				lookup: {
					key: LOOKUP_LINKS.FUNCTIONAL_AREAS,
					type: lookupType
				}
			}
		]
	};
};
export const getJobAdditionalInformationSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType: UserType;
}): IJobSubmitSchema => {
	return {
		title: '',
		fields: [
			{
				name: 'jobInformation.numberOfVacancies',
				label: t('number_of_vacancies'),
				valuePath: 'jobInformation.numberOfVacancies',
				inputType: INPUT_TYPE.NUMBER,
				columnsSpan: {lg: 6},
				min: 1,
				max: MAXIMUM_VACANCY,
				validations: [
					{rule: 'required'},
					{rule: 'min', value: 1, message: t('minimum_value_is_one')}
				]
			},
			{
				name: 'jobInformation.minimumEducation',
				label: t('minimum_education'),
				valuePath: 'jobInformation.minimumEducation',
				options: [],
				columnsSpan: {lg: 6},
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				lookup: {
					key: LOOKUP_LINKS.EDUCATIONAL_LEVELS,
					type: lookupType
				},
				validations: [{rule: 'required'}]
			},
			{
				name: 'yearsOfExperience',
				label: t('years_of_experience'),
				columnsSpan: {lg: 6},
				inputType: INPUT_TYPE.COMPOSITE,
				children: [
					{
						name: 'jobInformation.yearsOfExperienceFrom',
						valuePath: 'jobInformation.yearsOfExperienceFrom',
						placeholder: t('from'),
						min: 0,
						columnsSpan: {lg: 6},
						max: EXPERIENCE_LIMIT,
						inputType: INPUT_TYPE.NUMBER,
						validations: [
							{
								rule: 'lessThanField',
								message: t('this_value_must_be_less_than', {
									value: ''
								}),
								matchField:
									'jobInformation.yearsOfExperienceTo',
								isWithValue: true
							},
							{
								rule: 'dependentFieldRequired',
								message: t('required_validation'),
								matchField: 'jobInformation.yearsOfExperienceTo'
							}
						]
					},
					{
						name: 'jobInformation.yearsOfExperienceTo',
						placeholder: t('to'),
						min: 1,
						valuePath: 'jobInformation.yearsOfExperienceTo',
						columnsSpan: {lg: 6},
						inputType: INPUT_TYPE.NUMBER,
						max: EXPERIENCE_LIMIT,
						validations: [
							{
								rule: 'greaterThanField',
								message: t('this_value_must_be_more_than', {
									value: ''
								}),
								matchField:
									'jobInformation.yearsOfExperienceFrom',
								isWithValue: true
							},
							{
								rule: VALIDATION_RULES.EXPERIENCE_LIMIT,
								value: EXPERIENCE_LIMIT,
								message: t('value_should_be_max_or_less', {
									value: EXPERIENCE_LIMIT
								})
							},
							{
								rule: 'dependentFieldRequired',
								message: t('required_validation'),
								matchField:
									'jobInformation.yearsOfExperienceFrom'
							}
						]
					}
				]
			},
			{
				name: 'jobInformation.experienceLevel',
				label: t('experience_level'),
				columnsSpan: {lg: 6},
				valuePath: 'jobInformation.experienceLevel',

				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				lookup: {
					key: LOOKUP_LINKS.EXPERIENCE_LEVELS,
					type: lookupType
				}
			},
			{
				name: 'jobInformation.expectedMonthlySalary',
				label: t('expected_monthly_salary'),
				valuePath: 'jobInformation.expectedMonthlySalary',

				columnsSpan: {lg: 6},
				inputType: INPUT_TYPE.COMPOSITE,
				children: [
					{
						name: 'jobInformation.expectedMonthlySalary.expectedSalaryFrom',
						valuePath:
							'jobInformation.expectedMonthlySalary.expectedSalaryFrom',
						placeholder: t('from'),
						inputType: INPUT_TYPE.NUMBER,
						min: MIN_SALARY_LIMIT,
						max: SALARY_LIMIT,
						columnsSpan: {lg: 6},
						validations: [
							{
								rule: 'lessThanField',
								message: t('this_value_must_be_less_than', {
									value: ''
								}),
								matchField:
									'jobInformation.expectedMonthlySalary.expectedSalaryTo',
								isWithValue: true
							},
							{
								rule: 'dependentFieldRequired',
								message: t('required_validation'),
								matchField:
									'jobInformation.expectedMonthlySalary.expectedSalaryTo'
							},
							{
								rule: 'dependentFieldRequired',
								message: t('required_validation'),
								matchField:
									'jobInformation.expectedMonthlySalary.currency'
							}
						]
					},
					{
						name: 'jobInformation.expectedMonthlySalary.expectedSalaryTo',
						placeholder: t('to'),
						valuePath:
							'jobInformation.expectedMonthlySalary.expectedSalaryTo',
						inputType: INPUT_TYPE.NUMBER,
						min: MIN_SALARY_LIMIT,
						max: SALARY_LIMIT,
						columnsSpan: {lg: 6},
						validations: [
							{
								rule: 'greaterThanField',
								message: t('this_value_must_be_more_than', {
									value: ''
								}),
								matchField:
									'jobInformation.expectedMonthlySalary.expectedSalaryFrom',
								isWithValue: true
							},
							{
								rule: 'dependentFieldRequired',
								message: t('required_validation'),
								matchField:
									'jobInformation.expectedMonthlySalary.expectedSalaryFrom'
							},
							{
								rule: 'dependentFieldRequired',
								message: t('required_validation'),
								matchField:
									'jobInformation.expectedMonthlySalary.currency'
							}
						]
					}
				]
			},
			{
				name: 'jobInformation.expectedMonthlySalary.currency',
				label: t('currency'),
				valuePath: 'jobInformation.expectedMonthlySalary.currency',
				columnsSpan: {lg: 6},
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				lookup: {
					key: LOOKUP_LINKS.CURRENCIES,
					type: lookupType
				},
				validations: [
					{
						rule: 'dependentFieldRequired',
						message: t('required_validation'),
						matchField:
							'jobInformation.expectedMonthlySalary.expectedSalaryTo'
					},
					{
						rule: 'dependentFieldRequired',
						message: t('required_validation'),
						matchField:
							'jobInformation.expectedMonthlySalary.expectedSalaryFrom'
					}
				]
			},
			{
				name: 'startAndExpiryDate',
				inputType: INPUT_TYPE.COMPOSITE,
				children: [
					{
						name: 'jobInformation.startDate',
						label: t('start_date'),
						inputType: INPUT_TYPE.DATE_PICKER,
						valuePath: 'jobInformation.startDate',
						minDate: todayDate,
						columnsSpan: {lg: 6},
						validations: [
							{rule: 'required'},
							{
								rule: 'minDate',
								value: todayDate,
								message: t('minimum_date_is_date', {
									date: todayDate
								})
							},
							{
								rule: 'dateEarlierThan',
								message: t('field_must_be_less_than', {
									field: t('start_date'),
									value: ''
								}),
								matchField: 'jobInformation.expiryDate',
								isWithValue: true
							},
							{
								rule: 'dateEarlierThan',
								message: t(
									'field_should_be_earlier_than_matched_field',
									{
										field: t('start_date'),
										matchedField: t('joining_date')
									}
								),
								matchField: 'jobInformation.joiningDate'
							}
						]
					},
					{
						name: 'jobInformation.expiryDate',
						label: t('end_date'),
						valuePath: 'jobInformation.expiryDate',
						inputType: INPUT_TYPE.DATE_PICKER,
						minDate: tomorrowDate,
						columnsSpan: {lg: 6},
						validations: [
							{rule: 'required'},
							{
								rule: 'minDate',
								value: tomorrowDate,
								message: t('minimum_date_is_date', {
									date: tomorrowDate
								})
							},
							{
								rule: 'dateLaterThan',
								message: t('field_must_be_more_than', {
									field: t('end_date')
								}),
								matchField: 'jobInformation.startDate',
								isWithValue: true
							}
						]
					}
				]
			},
			{
				name: 'jobInformation.joiningDate',
				label: t('joining_date'),
				columnsSpan: {lg: 6},
				children: [
					{
						inputType: INPUT_TYPE.DATE_PICKER,
						name: 'jobInformation.joiningDate',
						valuePath: 'jobInformation.joiningDate',
						placeholder: t('joining_date'),
						minDate: tomorrowDate,
						validations: [
							{
								rule: 'minDate',
								value: tomorrowDate,
								message: t('minimum_date_is_date', {
									date: tomorrowDate
								})
							},
							{
								rule: 'dateLaterThan',
								message: t(
									'field_should_be_later_than_matched_field',
									{
										field: t('joining_date'),
										matchedField: t('start_date')
									}
								),
								matchField: 'jobInformation.startDate'
							}
						]
					},
					{
						inputType: INPUT_TYPE.SWITCH,
						name: 'jobInformation.immediatelyHiring',
						size: 'sm',
						label: t('immediately'),
						valuePath: 'jobInformation.immediatelyHiring'
					}
				],
				component: KbFieldWithCheckbox,
				inputType: INPUT_TYPE.COMPOSITE
			},
			{
				name: 'jobInformation.certificates',
				label: t('certificates'),
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				valuePath: 'jobInformation.certificates',
				multiselect: true,
				options: [],
				columnsSpan: {lg: 6},
				lookup: {
					key: LOOKUP_LINKS.CERTIFICATES,
					type: lookupType
				}
			},
			{
				name: 'jobInformation.languages',
				label: t('languages'),
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				valuePath: 'jobInformation.languages',
				multiselect: true,
				options: [],
				columnsSpan: {lg: 6},
				lookup: {
					key: LOOKUP_LINKS.LANGUAGES,
					type: lookupType
				},
				validations: [{rule: 'required'}]
			},
			{
				name: 'jobInformation.gender',
				label: t('gender'),
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				valuePath: 'jobInformation.gender',
				options: [],
				columnsSpan: {lg: 6},
				lookup: {
					key: LOOKUP_LINKS.GENDERS,
					type: lookupType
				},
				validations: [{rule: 'required'}]
			},
			{
				name: 'jobInformation.maritalStatus',
				label: t('marital_status'),
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				valuePath: 'jobInformation.maritalStatus',
				options: [],
				columnsSpan: {lg: 6},
				lookup: {
					key: LOOKUP_LINKS.MARITAL_STATUS,
					type: lookupType
				},
				validations: [{rule: 'required'}]
			}
		]
	};
};
