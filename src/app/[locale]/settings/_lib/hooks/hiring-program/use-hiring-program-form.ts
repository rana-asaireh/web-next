import {useCallback, useEffect, useState} from 'react';
import {useRouter} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {useError} from '@bloovo/web-core/hooks';
import {HIRING_PROGRAM_API_LINKS} from '@settings/_lib/constants/api';
import {HIRING_PROGRAM_ROUTES} from '@settings/_lib/constants/routes.constants';
import {
	IHiringProgramDetail,
	IHiringProgramFormData,
	IHiringProgramPayload,
	IUseHiringProgramFormReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';

export const useHiringProgramForm = ({
	hiringProgramData
}: {
	hiringProgramData?: IHiringProgramDetail;
}): IUseHiringProgramFormReturn => {
	const router = useRouter();
	const t = useTranslations('hiring_program');
	const [isLoading, setIsLoading] = useState(false);
	const {setErrors, resetErrors} = useError();

	const hiringProgramId = hiringProgramData?._id;
	const isUpdateMode = !!hiringProgramId;

	// Initialize form
	const form = useZodForm<IHiringProgramFormData>({
		inputSchema: [],
		defaultValues: {
			name: '',
			arabicName: '',
			internal_hiring: '',
			stage_template: '',
			matching_formula: []
		}
	});

	// Populate form with initial data (for update mode)
	const setFormDefaultsFromData = useCallback(() => {
		if (!hiringProgramData) return;

		const {translations, internal_hiring, stage_template, matching_formula} = hiringProgramData;

		form.reset({
			name: translations?.EN?.name || '',
			arabicName: translations?.AR?.name || '',
			internal_hiring: internal_hiring || '',
			stage_template: stage_template?._id || '',
			matching_formula: matching_formula || []
		});
	}, [hiringProgramData, form]);

	useEffect(() => {
		if (hiringProgramData && isUpdateMode) {
			setFormDefaultsFromData();
		}
	}, [hiringProgramData, isUpdateMode, setFormDefaultsFromData]);

	// Prepare payload for API
	const preparePayload = (data: IHiringProgramFormData): IHiringProgramPayload => {
		const {name, arabicName, internal_hiring, stage_template, matching_formula} = data;

		return {
			name,
			internal_hiring,
			stage_template: stage_template || undefined,
			translations: {
				AR: {name: arabicName},
				EN: {name}
			},
			matching_formula: matching_formula.map(
				({is_relative, is_internal_data_hub, compare_from_job_post, ...formula}) => ({
					...formula,
					is_relative: !!is_relative,
					is_internal_data_hub: !!is_internal_data_hub,
					compare_from_job_post: !!compare_from_job_post
				})
			)
		};
	};

	// Navigate back to list
	const redirectToList = useCallback(() => {
		const redirectUrl = getRouteWithLocale({
			route: HIRING_PROGRAM_ROUTES.LIST
		});
		router.push(redirectUrl);
	}, [router]);

	// Form submission
	const onSubmit = useCallback(
		async (data: IHiringProgramFormData): Promise<void> => {
			setIsLoading(true);
			resetErrors();

			try {
				const payload = preparePayload(data);

				if (isUpdateMode && hiringProgramId) {
					await kbFetch(HIRING_PROGRAM_API_LINKS.UPDATE(hiringProgramId), {
						method: 'PUT',
						payload
					});
					showSuccessToast({message: t('hiring_program_updated_successfully')});
				} else {
					await kbFetch(HIRING_PROGRAM_API_LINKS.CREATE, {
						method: 'POST',
						payload
					});
					showSuccessToast({message: t('hiring_program_created_successfully')});
				}

				// Revalidate cache
				await revalidateByBaseApiKeys({
					keysToRevalidate: [HIRING_PROGRAM_API_LINKS.GET_ALL],
					revalidate: true
				});

				redirectToList();
			} catch (error) {
				setErrors(error as Error);
			} finally {
				setIsLoading(false);
			}
		},
		[isUpdateMode, hiringProgramId, t, resetErrors, setErrors, redirectToList]
	);

	return {
		form,
		isLoading,
		onSubmit
	};
};
