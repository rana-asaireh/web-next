import {useCallback} from 'react';
import {useTranslations} from 'next-intl';
import {getHiringProgramFormSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {useRouter} from 'next/navigation';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {HIRING_PROGRAM_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useHiringProgramActions} from './use-hiring-program-actions';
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

	const hiringProgramId = hiringProgramData?._id;
	const isUpdateMode = !!hiringProgramId;
	const t = useTranslations('hiring_program');

	const inputSchema = getHiringProgramFormSchema({t});

	// Navigate back to list
	const redirectToList = useCallback(() => {
		const redirectUrl = getRouteWithLocale({
			route: HIRING_PROGRAM_ROUTES.LIST
		});
		router.push(redirectUrl);
	}, [router]);

	// Get actions hook with onSuccess callback
	const {onSubmit: submitHiringProgram, isSubmittingHiringProgram} = useHiringProgramActions({
		onSuccess: redirectToList
	});

	// Initialize form
	const form = useZodForm<IHiringProgramFormData>({
		inputSchema,
		defaultValues: hiringProgramData || {
			name: '',
			arabicName: '',
			internal_hiring: '',
			stage_template: '',
			matching_formula: []
		},
		validateDependencyFields: true
	});

	// Prepare payload for API
	const preparePayload = (data: IHiringProgramFormData): IHiringProgramPayload => {
		const {name, translations, matching_formula, ...restData} = data;

		return {
			...restData,
			name,
			translations: {
				...translations,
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

	// Form submission - delegate to actions hook
	const onSubmit = async (data: IHiringProgramFormData): Promise<void> => {
		const payload = preparePayload(data);
		const actionType = isUpdateMode ? 'update' : 'create';

		await submitHiringProgram({
			formValue: {
				...payload,
				_id: hiringProgramId
			},
			actionType
		});
	};

	return {
		form,
		isSubmittingHiringProgram,
		onSubmit
	};
};
