'use client';

import {UseFormReturn} from 'react-hook-form';
import {useLocale, useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {formatDateByPattern, kbFetch, showSuccessToast, prepareFormData} from '@bloovo/web-core/utils';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {USER_SETTINGS_APIS, CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {IEmployerProfileSection, IUpdateEmployerProfilePayload} from '@users/_lib/models/user-settings.interface';
import {getUpdateEmployerProfileSchema} from '@users/_lib/utils/user-settings/update-employer-profile-schema';
import dayjs from 'dayjs';

export const useUpdateEmployerProfile = (): {
	loading: boolean;
	error: Errors | null;
	methods: UseFormReturn<
		Omit<Partial<IUpdateEmployerProfilePayload>, 'establishment_date'> & {establishment_date?: Date | null}
	>;
	companyBasicDetails: IEmployerProfileSection;
	motherCompanyLocation: IEmployerProfileSection;
	employerDetailsSchema: IEmployerProfileSection;
	handleUpdateProfile: (
		data: Omit<Partial<IUpdateEmployerProfilePayload>, 'establishment_date'> & {establishment_date?: Date | null}
	) => Promise<void>;
	t: ReturnType<typeof useTranslations<'user_settings'>>;
} => {
	const t = useTranslations('user_settings');
	const {error, setErrors, resetErrors} = useError();
	const locale = useLocale();
	const {userFullData} = useCurrentUserContext();
	const adminData = userFullData as IAdminUserData;

	const sections = getUpdateEmployerProfileSchema({t, locale: locale.toUpperCase()});
	const [companyBasicDetails, motherCompanyLocation, contactInformationSchema, visualInformationSchema] = sections;
	const employerDetailsSchema: IEmployerProfileSection = {
		title: undefined,
		fields: [...contactInformationSchema.fields, ...visualInformationSchema.fields]
	};
	const allFields = sections.flatMap((section) => section.fields);

	const getDefaultValues = (): Omit<Partial<IUpdateEmployerProfilePayload>, 'establishment_date'> & {
		establishment_date?: Date | null;
	} => {
		const employerInfo = adminData.employer_info as Partial<IUpdateEmployerProfilePayload> | undefined;
		const {
			company_name,
			company_country,
			company_city,
			company_sector,
			establishment_date,
			company_type,
			company_classification,
			company_size,
			cr_number,
			website_url,
			mother_company_location,
			address_line_1,
			address_line_2,
			p_o_box,
			company_email,
			profile_picture,
			cover_picture,
			first_name,
			last_name,
			phone_number,
			email
		} = {...(employerInfo || {}), ...adminData};

		const formData: Omit<Partial<IUpdateEmployerProfilePayload>, 'establishment_date'> & {
			establishment_date?: Date | null;
		} = {
			company_name: company_name || '',
			company_country: company_country || '',
			company_city: company_city || '',
			company_sector: company_sector || '',
			...(establishment_date
				? {establishment_date: dayjs(establishment_date).toDate()}
				: {establishment_date: null}),
			company_type: company_type || '',
			company_classification: company_classification || '',
			company_size: company_size || '',
			cr_number: cr_number || '',
			...(website_url && {website_url}),
			...(mother_company_location?.mother_company_country || mother_company_location?.mother_company_city
				? {
						mother_company_location: {
							mother_company_country: (mother_company_location.mother_company_country as string) || null,
							mother_company_city: (mother_company_location.mother_company_city as string) || null
						}
					}
				: {}),
			first_name: first_name || '',
			last_name: last_name || '',
			phone_number: phone_number || '',
			address_line_1: address_line_1 || '',
			...(address_line_2 && {address_line_2}),
			...(p_o_box && {p_o_box}),
			company_email: company_email || '',
			email: email || '',
			...(profile_picture && {profile_picture}),
			...(cover_picture && {cover_picture})
		};

		prepareFormData(formData, locale.toUpperCase() as LANGUAGES_ABBREVIATION, '');

		return formData;
	};

	const methods = useZodForm({
		inputSchema: allFields,
		defaultValues: getDefaultValues(),
		validateDependencyFields: true
	});

	const handleUpdateProfile = async (
		data: Omit<Partial<IUpdateEmployerProfilePayload>, 'establishment_date'> & {establishment_date?: Date | null}
	): Promise<void> => {
		resetErrors();

		const formData = {...data};
		prepareFormData(formData, locale.toUpperCase() as LANGUAGES_ABBREVIATION, '');

		const formattedData: IUpdateEmployerProfilePayload = {
			...formData,
			step: 2,
			company_name: formData.company_name as string,
			company_country: formData.company_country as string,
			company_city: formData.company_city as string,
			company_sector: formData.company_sector as string,
			establishment_date: data.establishment_date
				? formatDateByPattern({
						date: data.establishment_date,
						pattern: 'YYYY-MM-DD'
					})
				: '',
			company_type: formData.company_type as string,
			company_classification: formData.company_classification as string,
			company_size: formData.company_size as string,
			cr_number: formData.cr_number as string,
			first_name: formData.first_name as string,
			last_name: formData.last_name as string,
			phone_number: formData.phone_number as string,
			address_line_1: formData.address_line_1 as string,
			company_email: formData.company_email as string,
			email: formData.email as string,
			...(formData.mother_company_location?.mother_company_country ||
			formData.mother_company_location?.mother_company_city
				? {
						mother_company_location: {
							mother_company_country:
								(formData.mother_company_location.mother_company_country as string) || null,
							mother_company_city:
								(formData.mother_company_location.mother_company_city as string) || null
						}
					}
				: {})
		};

		try {
			const employerId = userFullData!._id;
			await kbFetch(USER_SETTINGS_APIS.UPDATE_EMPLOYER_PROFILE({employerId}), {
				method: 'PUT',
				payload: formattedData
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [CURRENT_USER_APIS.ME]
			});
			showSuccessToast({
				message: t('employer_profile_updated_successfully')
			});
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	return {
		loading: methods.formState.isSubmitting,
		error,
		methods,
		companyBasicDetails,
		motherCompanyLocation,
		employerDetailsSchema,
		handleUpdateProfile,
		t
	};
};
