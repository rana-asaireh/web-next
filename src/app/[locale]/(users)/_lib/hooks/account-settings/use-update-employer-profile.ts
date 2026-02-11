'use client';

import {useTransition} from 'react';
import {UseFormReturn} from 'react-hook-form';
import {useError} from '@bloovo/web-core/hooks';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {formatDateByPattern, kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ACCOUNT_SETTINGS_APIS, CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {IAdminUserData, IUserFullData} from '@users/_lib/models/user-data.interface';
import {
	IEmployerInfo,
	IEmployerProfileSection,
	IUpdateEmployerProfileFormValues,
	IUpdateEmployerProfilePayload
} from '@users/_lib/models/account-settings.interface';
import {getUpdateEmployerProfileSchema} from '@users/_lib/utils/account-settings/update-employer-profile-schema';
import dayjs from 'dayjs';

export const useUpdateEmployerProfile = ({
	t,
	tFields,
	locale,
	userFullData
}: {
	t: ITranslateFunction;
	tFields: ITranslateFunction;
	locale: string;
	userFullData: IUserFullData;
}): {
	loading: boolean;
	error: Errors | null;
	methods: UseFormReturn<IUpdateEmployerProfileFormValues>;
	sections: IEmployerProfileSection[];
	handleUpdateProfile: (data: IUpdateEmployerProfileFormValues) => Promise<void>;
	isMotherCompanySection: (fields: InputSchema[]) => boolean;
} => {
	const [isPending, startTransition] = useTransition();
	const {error, setErrors, resetErrors} = useError();
	const adminData = userFullData as IAdminUserData;

	const sections = getUpdateEmployerProfileSchema({t, tFields, locale: locale.toUpperCase()});
	const allFields = sections.flatMap((section) => section.fields);

	const getItemId = (item: {_id: string} | string | null | undefined): string | null => {
		if (!item) return null;
		if (typeof item === 'string') return item;

		return item._id || null;
	};

	const getDefaultValues = (): IUpdateEmployerProfileFormValues => {
		const employerInfo = adminData.employer_info as IEmployerInfo | undefined;
		const employerCompany = employerInfo?.employer_company;
		const motherLocation = employerCompany?.mother_company_location;

		return {
			company_name: employerCompany?.name || '',
			company_country: getItemId(employerCompany?.country) || null,
			company_city: getItemId(employerCompany?.city) || null,
			company_sector: getItemId(employerCompany?.sector) || null,
			establishment_date: employerCompany?.establishment_date
				? dayjs(employerCompany.establishment_date).toDate()
				: null,
			company_type: getItemId(employerCompany?.type) || null,
			company_classification: getItemId(employerCompany?.classification) || null,
			company_size: getItemId(employerCompany?.size) || null,
			cr_number: employerCompany?.cr_number || '',
			website_url: employerCompany?.website_url || '',
			mother_company_country:
				getItemId(motherLocation?.mother_company_country) ||
				getItemId(employerCompany?.mother_company_country) ||
				null,
			mother_company_city:
				getItemId(motherLocation?.mother_company_city) ||
				getItemId(employerCompany?.mother_company_city) ||
				null,
			first_name: adminData.first_name || '',
			last_name: adminData.last_name || '',
			phone_number: adminData.phone_number || '',
			address_line_1: employerInfo?.address_line_1 || '',
			address_line_2: employerInfo?.address_line_2 || '',
			p_o_box: employerInfo?.p_o_box || '',
			company_email: employerCompany?.email || '',
			email: adminData.email || '',
			profile_picture: employerCompany?.profile_picture || '',
			cover_picture: employerCompany?.cover_picture || ''
		};
	};

	const methods = useZodForm({
		inputSchema: allFields,
		defaultValues: getDefaultValues(),
		validateDependencyFields: true
	});

	const handleUpdateProfile = async (data: IUpdateEmployerProfileFormValues): Promise<void> => {
		resetErrors();

		const formattedData: IUpdateEmployerProfilePayload = {
			company_name: data.company_name,
			company_country: data.company_country || '',
			company_city: data.company_city || '',
			company_sector: data.company_sector || '',
			establishment_date: data.establishment_date
				? formatDateByPattern({
						date: data.establishment_date,
						pattern: 'YYYY-MM-DD'
					})
				: '',
			company_type: data.company_type || '',
			company_classification: data.company_classification || '',
			company_size: data.company_size || '',
			cr_number: data.cr_number,
			website_url: data.website_url,
			first_name: data.first_name,
			last_name: data.last_name,
			phone_number: data.phone_number,
			address_line_1: data.address_line_1,
			address_line_2: data.address_line_2,
			p_o_box: data.p_o_box,
			company_email: data.company_email,
			email: data.email,
			profile_picture: data.profile_picture,
			cover_picture: data.cover_picture
		};

		if (data.mother_company_country || data.mother_company_city) {
			formattedData.mother_company_location = {
				mother_company_country: data.mother_company_country || null,
				mother_company_city: data.mother_company_city || null
			};
		}

		await new Promise<void>((resolve) => {
			startTransition(() => {
				(async () => {
					try {
						const employerId = userFullData._id;
						await kbFetch(ACCOUNT_SETTINGS_APIS.UPDATE_EMPLOYER_PROFILE({employerId}), {
							method: 'PUT',
							payload: {
								step: 2,
								...formattedData
							}
						});
						await revalidateByBaseApiKeys({
							keysToRevalidate: [CURRENT_USER_APIS.ME]
						});
						showSuccessToast({
							message: t('employer_profile_updated_successfully')
						});
						resolve();
					} catch (error) {
						setErrors(error as Errors);
						resolve();
					}
				})();
			});
		});
	};

	const isMotherCompanySection = (fields: InputSchema[]): boolean =>
		fields.some((field) => field.name === 'mother_company_country' || field.name === 'mother_company_city');

	return {
		loading: isPending,
		error,
		methods,
		sections,
		handleUpdateProfile,
		isMotherCompanySection
	};
};
