import {Errors} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {UseFormReturn} from 'react-hook-form';

export interface ICompanyInfoFormValues {
	company_domain: string[];
	user_domain_restriction: string[];
	fake_emails_restriction: string[];
	company_name_en: string;
	company_name_ar: string;
	company_website: string;
}

export interface ICompanyInfoUpdatePayload extends Omit<ICompanyInfoFormValues, 'company_name_en' | 'company_name_ar'> {
	translations: {
		EN: {company_name: string};
		AR: {company_name: string};
	};
}

export interface IUseCompanyInfoFormReturn {
	methods: UseFormReturn<ICompanyInfoFormValues>;
	inputSchema: InputSchema[];
	loading: boolean;
	error: Errors | null;
	handleUpdateCompanyInfo: (values: ICompanyInfoFormValues) => Promise<void>;
}
