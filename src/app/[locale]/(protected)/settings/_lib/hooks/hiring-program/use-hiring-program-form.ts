import {useTranslations} from 'next-intl';
import {getHiringProgramFormSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useHiringProgramActions} from './use-hiring-program-actions';
import {
	IHiringProgramDetail,
	IHiringProgramFormData,
	IHiringProgramPayload,
	IUseHiringProgramFormReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {useHiringProgramJobSeekerFieldsList} from './use-hiring-program-job-seeker-fields-list';

export const useHiringProgramForm = ({
	hiringProgramData
}: {
	hiringProgramData?: IHiringProgramDetail;
}): IUseHiringProgramFormReturn => {
	const hiringProgramId = hiringProgramData?._id;
	const isUpdateMode = !!hiringProgramId;
	const t = useTranslations('hiring_program');

	// Get actions hook with onSuccess callback
	const {onSubmit: submitHiringProgram, isSubmittingHiringProgram} = useHiringProgramActions();
	const {jobseekerFields} = useHiringProgramJobSeekerFieldsList();
	const inputSchema = getHiringProgramFormSchema({t, jobseekerFields: jobseekerFields || []});

	// Initialize form
	const form = useZodForm<IHiringProgramFormData>({
		inputSchema,
		defaultValues: hiringProgramData || {
			name: '',
			translations: {
				AR: {name: ''}
			},
			internal_hiring: '',
			stage_template: '',
			matching_formula: []
		},
		validateDependencyFields: true,
		reValidateMode: 'onSubmit'
	});

	// Prepare payload for API
	const preparePayload = (data: IHiringProgramFormData): IHiringProgramPayload => {
		const {name, translations, stage_template, ...restData} = data;

		return {
			...restData,
			name,
			...(stage_template && {stage_template}),
			translations: {
				...translations,
				EN: {name}
			}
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
