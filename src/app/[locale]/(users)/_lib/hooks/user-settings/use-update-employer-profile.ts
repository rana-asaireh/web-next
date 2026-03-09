'use client';

import {useLocale, useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {Errors, LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {formatDateByPattern, kbFetch, showSuccessToast, prepareFormData} from '@bloovo/web-core/utils';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {USER_SETTINGS_APIS, CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {
	IEmployerProfileSection,
	IUpdateEmployerProfilePayload,
	IUseUpdateEmployerProfileReturn,
	IUpdateEmployerProfileFormData
} from '@users/_lib/models/user-settings.interface';
import {
	getUpdateEmployerProfileSchema,
	OUTPUT_DATE_FORMAT_PATTERN
} from '@users/_lib/utils/user-settings/update-employer-profile-schema';
import dayjs from 'dayjs';
import {updateUserDataInStorage} from '@users/_lib/utils/users-storage';

export const useUpdateEmployerProfile = (): IUseUpdateEmployerProfileReturn => {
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

	const getDefaultValues = () => {
		const employerInfo = adminData.employer_info as Partial<IUpdateEmployerProfilePayload> | undefined;

		const formData = {
			establishment_date: employerInfo?.establishment_date
				? dayjs(employerInfo.establishment_date).toDate()
				: null,
			company_name: employerInfo?.company_name || '',
			company_country: employerInfo?.company_country || '',
			company_city: employerInfo?.company_city || '',
			company_sector: employerInfo?.company_sector || '',
			company_type: employerInfo?.company_type || '',
			company_classification: employerInfo?.company_classification || '',
			company_size: employerInfo?.company_size || '',
			cr_number: employerInfo?.cr_number || '',
			website_url: employerInfo?.website_url || '',
			first_name: adminData?.first_name || '',
			last_name: adminData?.last_name || '',
			phone_number: adminData?.phone_number || '',
			address_line_1: employerInfo?.address_line_1 || '',
			address_line_2: employerInfo?.address_line_2 || '',
			p_o_box: employerInfo?.p_o_box || '',
			company_email: employerInfo?.company_email || '',
			email: adminData?.email || '',
			profile_picture: employerInfo?.profile_picture || '',
			cover_picture: employerInfo?.cover_picture || ''
		};

		prepareFormData(formData, locale as LANGUAGES_ABBREVIATION, '');

		return {...formData};
	};

	const methods = useZodForm<IUpdateEmployerProfileFormData>({
		inputSchema: allFields,
		defaultValues: getDefaultValues(),
		validateDependencyFields: true
	});

	const handleUpdateProfile = async (data: IUpdateEmployerProfileFormData): Promise<void> => {
		resetErrors();
		const formData = {...data};

		const formattedData: IUpdateEmployerProfilePayload = {
			...formData,
			step: 2,
			establishment_date: data.establishment_date
				? formatDateByPattern({
						date: data.establishment_date,
						pattern: OUTPUT_DATE_FORMAT_PATTERN
					})
				: ''
		} as IUpdateEmployerProfilePayload;

		try {
			const employerId = userFullData!._id;
			await kbFetch(USER_SETTINGS_APIS.UPDATE_EMPLOYER_PROFILE({employerId}), {
				method: 'PUT',
				payload: formattedData
			});
			await updateUserDataInStorage({
				newUserData: {
					...(formattedData as Partial<IAdminUserData>),
					employer_info: {
						...(adminData.employer_info || {}),
						...formattedData
					}
				}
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
