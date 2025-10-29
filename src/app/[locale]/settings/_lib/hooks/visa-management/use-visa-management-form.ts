import {useCallback, useEffect, useState} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {VISA_MANAGEMENT_LINKS} from '@settings/_lib/constants/api';
import {IVisaManagementItemGetModel} from '@settings/_lib/models/visa-management.interface';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useTranslations} from 'next-intl';
import {getVisaManagementFormSchema} from '@settings/_lib/utils/visa-management-schema';
import {useRouter} from 'next/navigation';
import {useLocale} from 'next-intl';
import {VISA_MANAGEMENT_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {
	IUseVisaManagementFormProps,
	IVisaFormData
} from '@settings/_lib/models/visa-management.interface';
import {getRouteWithLocale} from '@/app/[locale]/(core-adapter)/_lib/utils/general';
import {prepareFormData} from '@bloovo/web-core/utils';
import {LOOKUP_TYPES} from '@bloovo/web-core/inputs';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import dayjs from 'dayjs';
// import { convertApiErrorToInputError } from '@/app/[locale]/(errors)/_lib/utils/formate-to-web-core-error';

export const useVisaManagementForm = ({
	visaId
}: IUseVisaManagementFormProps): {
	form: ReturnType<typeof useZodForm<IVisaFormData>>;
	isLoading: boolean;
	onSubmit: (data: IVisaFormData) => Promise<void>;
} => {
	const router = useRouter();
	const t = useTranslations('visa_management');
	const [isLoading, setIsLoading] = useState(false);
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const {setErrors, resetErrors} = useError();

	const visaManagementFormSchema = getVisaManagementFormSchema({t, locale});
	const todayDate = new Date();
	const tomorrowDate = dayjs(new Date()).add(1, 'day').toDate();
	const form = useZodForm<IVisaFormData>({
		inputSchema: visaManagementFormSchema,
		defaultValues: {
			visa_issue_date: todayDate,
			visa_end_date: tomorrowDate
		}
	});

	// Fetch visa data if editing
	const {data: visaData} = useKbFetch<IVisaManagementItemGetModel>({
		url: visaId ? VISA_MANAGEMENT_LINKS.GET_VISA(visaId) : '',
		shouldHitApi: !!visaId
	});

	const setFormDefaultsFromVisaData = useCallback(() => {
		const visa = visaData as IVisaManagementItemGetModel;
		const cloneDataToView = {
			...JSON.parse(JSON.stringify(visa)),
			visa_status: JSON.stringify(visa.visa_status),
			allowed_nationality: visa.allowed_nationality.map(
				(nationality) => nationality._id
			)
		};

		prepareFormData(cloneDataToView, locale, LOOKUP_TYPES.JOB_POST);

		form.reset(cloneDataToView);
	}, [visaData, form, locale]);

	// Populate form with existing visa data
	useEffect(() => {
		if (visaData && visaId) {
			setFormDefaultsFromVisaData();
		}
	}, [visaData, visaId, form, setFormDefaultsFromVisaData]);

	// Handle form submission
	const getVisaManagementPayload = (data: IVisaFormData) => ({
		...data,
		visa_status: JSON.parse(data.visa_status)
	});

	const visaActions = useCallback(
		({id}: {id?: string}) => {
			return {
				create: async (data: IVisaFormData) => {
					const payload = getVisaManagementPayload(data);
					await kbFetch(VISA_MANAGEMENT_LINKS.CREATE_VISA, {
						method: 'POST',
						payload
					});
					showSuccessToast({message: t('visa_created_successfully')});
				},
				update: async (data: IVisaFormData) => {
					const payload = getVisaManagementPayload(data);
					await kbFetch(
						VISA_MANAGEMENT_LINKS.UPDATE_VISA(id as string),
						{
							method: 'PUT',
							payload
						}
					);
					showSuccessToast({message: t('visa_updated_successfully')});
				}
			};
		},
		[t]
	);

	const redirectToVisaManagementList = useCallback(() => {
		const redirectUrl = getRouteWithLocale({
			route: VISA_MANAGEMENT_SETTINGS_ROUTES.VISA_MANAGEMENT
		});
		router.push(redirectUrl);
	}, [router]);

	const onSubmit = useCallback(
		async (data: IVisaFormData): Promise<void> => {
			setIsLoading(true);
			try {
				resetErrors();
				try {
					const {create, update} = visaActions({id: visaId});
					await (visaId ? update : create)(data);

					// Revalidate data
					await revalidateByBaseApiKeys({
						keysToRevalidate: [
							VISA_MANAGEMENT_LINKS.GET_ALL_VISA_LIST
						],
						revalidate: true
					});

					redirectToVisaManagementList();
				} catch (error) {
					setErrors(error as Error);
				}
			} finally {
				setIsLoading(false);
			}
		},
		[
			visaId,
			visaActions,
			setErrors,
			resetErrors,
			redirectToVisaManagementList
		]
	);

	return {
		form,
		isLoading,
		onSubmit
	};
};
