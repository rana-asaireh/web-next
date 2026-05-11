import {UseFormReturn} from 'react-hook-form';
import {Errors} from '@bloovo/web-core/models';

export interface IDefaultValuesFormValues {
	jobseeker_country_of_residence?: string;
	jobseeker_nationality?: string;
	jobseeker_sector?: string;
	job_seeker_preferred_currency?: string;
	job_post_country_of_residence?: string;
	job_post_city?: string;
	job_post_nationality?: string;
	job_post_visa_status?: string;
	job_post_sector?: string;
	job_post_minimum_education?: string;
	job_post_job_type?: string;
	default_currency?: string;
	phone_default_country?: string;
}

export interface IDefaultValuesUpdatePayload {
	default_values: Omit<IDefaultValuesFormValues, 'default_currency' | 'phone_default_country'>;
	default_currency?: IDefaultValuesFormValues['default_currency'];
	phone_default_country?: IDefaultValuesFormValues['phone_default_country'];
}

export interface IUseDefaultValuesFormReturn {
	methods: UseFormReturn<IDefaultValuesFormValues>;
	loading: boolean;
	error: Errors | null;
	handleUpdateDefaultValues: (values: IDefaultValuesFormValues) => Promise<void>;
}
