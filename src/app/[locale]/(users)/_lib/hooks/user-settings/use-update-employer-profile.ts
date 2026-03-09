'use client';

import {useLocale, useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {Errors, LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast, prepareFormData} from '@bloovo/web-core/utils';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {USER_SETTINGS_APIS, CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {
	IUpdateEmployerProfilePayload,
	IUseUpdateEmployerProfileReturn,
	IUpdateEmployerProfileFormData
} from '@users/_lib/models/user-settings.interface';
import {getUpdateEmployerProfileSchema} from '@users/_lib/utils/user-settings/update-employer-profile-schema';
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
		const employerInfo = adminData.employer_info as Partial<IUpdateEmployerProfilePayload> | undefined;
		//ToDo:: To be changed according to backend new request payload
		const formData: Partial<IUpdateEmployerProfileFormData> = {
			...employerInfo,
			establishment_date: employerInfo?.establishment_date
				? dayjs(employerInfo.establishment_date).toDate()
				: null,
			...adminData,
			website_url: employerInfo?.website_url ?? ''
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
			establishment_date: `${data.establishment_date}`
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
		handleUpdateProfile,
		t
	};
};
