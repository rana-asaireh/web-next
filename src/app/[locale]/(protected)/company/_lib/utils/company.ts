import {ITranslateFunction} from '@bloovo/web-core/models';
import {ICompanyContact} from '../models/company.interface';

/**
 * Returns the contact fields for a company
 * @param company - The company contact details
 * @param t - The translation function
 * @returns Array of contact fields with labels and values
 */
export const getCompanyContactFields = ({
	company,
	t
}: {
	company: ICompanyContact;
	t: ITranslateFunction;
}): {label: string; value: string}[] => {
	const {contact_person_name, contact_person_title, contact_person_phone, email} = company ?? {};

	return [
		{
			label: t('contact_person_name'),
			value: contact_person_name
		},
		{
			label: t('title'),
			value: !!contact_person_title ? contact_person_title : t('not_found')
		},
		{
			label: t('phone_number'),
			value: contact_person_phone
		},
		{
			label: t('email_id'),
			value: email
		}
	];
};
