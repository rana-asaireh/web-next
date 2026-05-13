import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {stringArrayToKbOptions} from '@bloovo/web-core/utils';
import {InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getCompanyInfoSchema = ({
	t,
	companyDomainOptions,
	signUpDomainRestrictionOptions,
	fakeEmailsRestrictionOptions
}: {
	t: ITranslateFunction;
	companyDomainOptions: string[];
	signUpDomainRestrictionOptions: string[];
	fakeEmailsRestrictionOptions: string[];
}): InputSchema[] => [
	{
		name: 'company_domain',
		label: t('company_domain'),
		inputType: INPUT_TYPE.DROPDOWN,
		placeholder: t('select'),
		multiselect: true,
		creatable: true,
		searchable: true,
		SWRConfig,
		options: () => stringArrayToKbOptions({values: companyDomainOptions})
	},
	{
		name: 'user_domain_restriction',
		label: t('user_domain_restriction'),
		inputType: INPUT_TYPE.DROPDOWN,
		placeholder: t('select'),
		multiselect: true,
		creatable: true,
		searchable: true,
		SWRConfig,
		options: () => stringArrayToKbOptions({values: signUpDomainRestrictionOptions})
	},
	{
		name: 'fake_emails_restriction',
		label: t('fake_emails_restriction'),
		inputType: INPUT_TYPE.DROPDOWN,
		placeholder: t('select'),
		multiselect: true,
		creatable: true,
		searchable: true,
		SWRConfig,
		options: () => stringArrayToKbOptions({values: fakeEmailsRestrictionOptions})
	},
	{
		name: 'company_name_en',
		label: t('company_name_en'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter')
	},
	{
		name: 'company_name_ar',
		label: t('company_name_ar'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter')
	},
	{
		name: 'company_website',
		label: t('company_website'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter')
	}
];
