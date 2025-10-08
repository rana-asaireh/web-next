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
import {INPUT_PREFIX} from '@bloovo/web-core/constants';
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

export const useVisaManagementForm = ({
	visaId
}: IUseVisaManagementFormProps): {
	form: ReturnType<typeof useZodForm<IVisaFormData>>;
	isLoading: boolean;
	onSubmit: (data: IVisaFormData) => Promise<void>;
} => {
	const router = useRouter();
	const t = useTranslations('settings_visa_management');
	const [isLoading, setIsLoading] = useState(false);
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;

	const visaManagementFormSchema = getVisaManagementFormSchema({t});
	const form = useZodForm<IVisaFormData>({
		inputSchema: visaManagementFormSchema,
		defaultValues: {
			visa_issue_date: new Date().toISOString().split('T')[0],
			visa_end_date: new Date(
				new Date().setDate(new Date().getDate() + 1)
			)
				.toISOString()
				.split('T')[0]
		}
	});

	// Fetch visa data if editing
	const {data: visaData} = useKbFetch<IVisaManagementItemGetModel>({
		url: visaId ? VISA_MANAGEMENT_LINKS.GET_VISA(visaId) : '',
		shouldHitApi: !!visaId
	});
	const setFormDefaultsFromVisaData = useCallback(() => {
		const visa = visaData as IVisaManagementItemGetModel;
		const cloneDataToView = JSON.parse(JSON.stringify(visa));

		// Normalize lookups and IDs via shared utility
		prepareFormData(cloneDataToView, locale, LOOKUP_TYPES.JOB_SEEKER);

		form.reset({
			visa_number: String(cloneDataToView.visa_number),
			visa_job: String(cloneDataToView.visa_job),
			allowed_nationality: Array.isArray(
				cloneDataToView.allowed_nationality
			)
				? (cloneDataToView.allowed_nationality as unknown[]).map((n) =>
					String(
						(n as {id?: string; _id?: string})?.id ||
								(n as {id?: string; _id?: string})?._id ||
								n
					)
				)
				: [],
			[`allowed_nationality${INPUT_PREFIX.LOOKUP_INFO}`]:
				cloneDataToView[
					`allowed_nationality${INPUT_PREFIX.LOOKUP_INFO}`
				] || [],
			allowed_country: String(cloneDataToView.allowed_country),
			[`allowed_country${INPUT_PREFIX.LOOKUP_INFO}`]:
				cloneDataToView[`allowed_country${INPUT_PREFIX.LOOKUP_INFO}`] ||
				[],
			visa_issue_date: cloneDataToView?.visa_issue_date
				? new Date(cloneDataToView.visa_issue_date)
					.toISOString()
					.split('T')[0]
				: '',
			visa_end_date: cloneDataToView?.visa_end_date
				? new Date(cloneDataToView.visa_end_date)
					.toISOString()
					.split('T')[0]
				: '',
			visa_status: String(cloneDataToView.visa_status),
			notes: cloneDataToView.notes || ''
		});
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
	const createVisa = useCallback(
		async (data: IVisaFormData) => {
			const payload = getVisaManagementPayload(data);
			await kbFetch(VISA_MANAGEMENT_LINKS.CREATE_VISA, {
				method: 'POST',
				payload
			});
			showSuccessToast({
				message: t('visa_created_successfully')
			});
		},
		[t]
	);

	const updateVisa = useCallback(
		async (data: IVisaFormData) => {
			const payload = getVisaManagementPayload(data);
			await kbFetch(VISA_MANAGEMENT_LINKS.UPDATE_VISA(visaId as string), {
				method: 'PUT',
				payload
			});
			showSuccessToast({
				message: t('visa_updated_successfully')
			});
		},
		[visaId, t]
	);

	const onSubmit = useCallback(
		async (data: IVisaFormData): Promise<void> => {
			setIsLoading(true);
			try {
				if (visaId) {
					await updateVisa(data);
				} else {
					await createVisa(data);
				}

				// Revalidate data
				await revalidateByBaseApiKeys({
					keysToRevalidate: [VISA_MANAGEMENT_LINKS.GET_ALL_VISA_LIST]
				});

				// Redirect to list page
				const redirectUrl = getRouteWithLocale({
					route: VISA_MANAGEMENT_SETTINGS_ROUTES.VISA_MANAGEMENT
				});
				router.push(redirectUrl);
			} finally {
				setIsLoading(false);
			}
		},
		[visaId, router, createVisa, updateVisa]
	);

	return {
		form,
		isLoading,
		onSubmit
	};
};
