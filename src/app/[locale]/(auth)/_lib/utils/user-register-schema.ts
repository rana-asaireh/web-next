import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {
	PASSWORD_ACCEPTANCE_LIST,
	PASSWORD_REGEX_PATTERN
} from '@auth/_lib/constants/constants';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {LOOKUP_LINKS} from '@bloovo/web-core/inputs';
import {InputSchema} from '@bloovo/web-core/ui';

// Define the input schema generator function with translations
export const getEmployerRegisterInputsSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			label: t('company_name'),
			name: 'companyName',
			placeholder: t('enter_company_name'),
			validations: [
				{
					rule: 'required'
				}
			]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			label: t('email'),
			name: 'email',
			placeholder: t('enter_company_email_id'),
			validations: [
				{
					rule: 'required'
				},
				{rule: 'email'}
			]
		},
		{
			inputType: INPUT_TYPE.PASSWORD,
			label: t('password'),
			name: 'password',
			placeholder: t('enter_password'),
			passwordAcceptanceList: PASSWORD_ACCEPTANCE_LIST,
			validations: [
				{
					rule: 'required'
				},
				{
					rule: 'min',
					value: 8
				},
				{
					rule: 'regex',
					value: PASSWORD_REGEX_PATTERN
				}
			]
		},
		{
			inputType: INPUT_TYPE.PASSWORD,
			label: t('confirm_password'),
			name: 'confirmPassword',
			placeholder: t('confirm_your_password'),
			validations: [
				{
					rule: 'required'
				},
				{
					rule: 'match',
					matchField: 'password',
					message: t('passwords_must_match')
				}
			]
		}
	];
};
export const getJobseekerRegisterInputsSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			label: t('first_name'),
			name: 'firstName',
			placeholder: t('enter'),
			columnsSpan: {lg: '6'},
			validations: [
				{
					rule: 'required'
				}
			]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			label: t('last_name'),
			name: 'lastName',
			placeholder: t('enter'),
			columnsSpan: {lg: '6'},
			validations: [
				{
					rule: 'required'
				}
			]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			label: t('jobseeker_email'),
			name: 'email',
			placeholder: t('enter'),
			validations: [
				{
					rule: 'required'
				},
				{rule: 'email'}
			]
		},
		{
			inputType: INPUT_TYPE.PHONE,
			label: t('phone_number'),
			name: 'mobileNumber',
			validations: [
				{
					rule: 'required'
				}
			]
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			label: t('country'),
			name: 'currentCountryOfResidence',
			placeholder: t('select'),
			lookup: {
				key: LOOKUP_LINKS.COUNTRIES,
				type: 'Jobseeker'
			},
			columnsSpan: {lg: '6'},
			SWRConfig,
			validations: [
				{
					rule: 'required'
				}
			]
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			label: t('city'),
			placeholder: t('select'),
			name: 'currentCityOfResidence',
			lookup: {
				key: LOOKUP_LINKS.CITIES,
				dependentKey: 'currentCountryOfResidence',
				dependentPreferredKey: 'country',
				type: 'Jobseeker'
			},
			columnsSpan: {lg: '6'},
			SWRConfig,
			validations: [
				{
					rule: 'required'
				}
			]
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			label: t('nationality'),
			name: 'nationality',
			placeholder: t('select'),
			lookup: {
				key: LOOKUP_LINKS.COUNTRIES,
				type: 'Jobseeker'
			},
			SWRConfig,
			columnsSpan: {lg: 6},
			validations: [
				{
					rule: 'required'
				}
			]
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			label: t('gender'),
			name: 'gender',
			placeholder: t('select'),
			lookup: {
				key: LOOKUP_LINKS.GENDERS,
				type: 'Jobseeker'
			},
			validations: [
				{
					rule: 'required'
				}
			],
			SWRConfig,
			columnsSpan: {lg: 6}
		},
		{
			inputType: INPUT_TYPE.PASSWORD,
			label: t('password'),
			name: 'password',
			placeholder: t('enter'),
			passwordAcceptanceList: PASSWORD_ACCEPTANCE_LIST,
			columnsSpan: {lg: '6'},
			validations: [
				{
					rule: 'required'
				},
				{
					rule: 'min',
					value: 8
				},
				{
					rule: 'regex',
					value: PASSWORD_REGEX_PATTERN
				}
			]
		},
		{
			inputType: INPUT_TYPE.PASSWORD,
			label: t('confirm_password'),
			name: 'confirmPassword',
			placeholder: t('enter'),
			columnsSpan: {lg: '6'},

			validations: [
				{
					rule: 'required'
				},
				{
					rule: 'match',
					matchField: 'password',
					message: t('passwords_must_match')
				}
			]
		}
	];
};
