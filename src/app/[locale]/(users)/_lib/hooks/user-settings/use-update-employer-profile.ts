'use client';

import {useLocale, useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {Errors, LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {formatDateByPattern, kbFetch, showSuccessToast, prepareFormData} from '@bloovo/web-core/utils';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {USER_SETTINGS_APIS, CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {IAdminUserData, IUserData} from '@users/_lib/models/user-data.interface';
import {
	IUpdateEmployerProfilePayloadStorage,
	IUseUpdateEmployerProfileReturn,
	IUpdateEmployerProfileFormData,
	IEmployerInfo,
	IEmployerCompanyInfo,
	IUpdateEmployerProfilePayloadBackend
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
	const allFields = sections.flatMap((section) => section.fields);

	const getDefaultValues = () => {
		const employerInfo = (adminData?.employer_info as IEmployerInfo) ?? {};
		const employerCompany = (employerInfo.employer_company as IEmployerCompanyInfo) ?? {};
		const {first_name, last_name, phone_number, email} = adminData;

		const formData: IUpdateEmployerProfileFormData = {
			...employerInfo,
			...employerCompany,
			first_name,
			last_name,
			phone_number,
			login_email: email,
			establishment_date:
				employerCompany.establishment_date && employerCompany.establishment_date !== ''
					? dayjs(employerCompany.establishment_date).toDate()
					: null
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
		const formattedData: IUpdateEmployerProfilePayloadStorage = {
			step: 2,
			...formData,
			establishment_date: formatDateByPattern({
				date: formData.establishment_date,
				pattern: OUTPUT_DATE_FORMAT_PATTERN
			})
		};
		const formattedDataBackEnd: IUpdateEmployerProfilePayloadBackend = {
			...formattedData,
			company_name: formData.name,
			company_country: formData.country,
			company_city: formData.city,
			company_sector: formData.sector,
			company_type: formData.type,
			company_classification: formData.classification,
			company_size: formData.size,
			company_email: formData.email,
			email: formData.login_email
		};
		try {
			const employerId = userFullData!._id;
			await kbFetch(USER_SETTINGS_APIS.UPDATE_EMPLOYER_PROFILE({employerId}), {
				method: 'PUT',
				payload: formattedDataBackEnd
			});

			const {employer_info: existingEmployerInfo, ...restAdminData} = adminData as IAdminUserData;
			const {
				name,
				country,
				city,
				sector,
				type,
				classification,
				size,
				cr_number,
				website_url,
				mother_company_country,
				mother_company_city,
				profile_picture,
				cover_picture,
				email,
				establishment_date,
				address_line_1,
				address_line_2,
				p_o_box,
				first_name,
				last_name,
				phone_number
			} = formattedData;
			const updatedEmployerInfo = {
				...(existingEmployerInfo as IUserData),
				employer_company: {
					...((existingEmployerInfo as IUserData)?.employer_company ?? {}),
					name,
					country,
					city,
					sector,
					type,
					classification,
					size,
					cr_number,
					website_url,
					mother_company_country,
					mother_company_city,
					profile_picture,
					cover_picture,
					email,
					establishment_date
				},
				address_line_1,
				address_line_2,
				p_o_box
			};

			await updateUserDataInStorage({
				newUserData: {
					...restAdminData,
					first_name,
					last_name,
					full_name: `${first_name} ${last_name}`,
					phone_number,
					employer_info: updatedEmployerInfo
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
		handleUpdateProfile,
		t
	};
};
