import {useState, useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SALARY_SCALE_API_LINKS} from '@settings/_lib/constants/api';
import {
	ISalaryScaleLevel,
	ISalaryScaleLevelFormValues,
	ISalaryScaleLevelUpdatePayload,
	IUseSalaryScaleStructureReturn
} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {useFieldArray, useForm, useWatch} from 'react-hook-form';
import {IKbStepperTab} from '@bloovo/web-core/ui';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

export const useSalaryScaleStructure = (): IUseSalaryScaleStructureReturn => {
	const t = useTranslations('salary_scale_structure');
	const [isSubmitLoading, setSubmitIsLoading] = useState(false);
	const {setErrors, error, resetErrors} = useError();

	const methods = useForm<ISalaryScaleLevelFormValues>({
		defaultValues: {
			salaryScaleLevelsCounter: 0,
			levels: [{name: ''}]
		},
		mode: 'onChange'
	});

	const {fields, append, remove} = useFieldArray({
		control: methods.control,
		name: 'levels'
	});

	const {data: salaryScaleLevels, isLoading} = useKbFetch<ISalaryScaleLevel[]>({
		url: SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_LEVELS
	});

	const levels = useWatch({control: methods.control, name: 'levels'});

	const updateSalaryScaleLevels = async (data: ISalaryScaleLevelFormValues): Promise<void> => {
		resetErrors();
		setSubmitIsLoading(true);

		try {
			// Map form data to API payload format
			const payload: ISalaryScaleLevelUpdatePayload = {
				levels: data.levels.map((level, index) => ({
					name: level.name,
					order: index + 1,
					id: salaryScaleLevels?.find((existingLevel) => existingLevel.order === index + 1)?._id
				})),
				main: false
			};

			await kbFetch(SALARY_SCALE_API_LINKS.UPDATE_SALARY_SCALE_LEVELS, {
				method: 'PUT',
				payload
			});

			// Revalidate cache to refresh the data
			await revalidateByBaseApiKeys({keysToRevalidate: [SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_LEVELS]});

			showSuccessToast({
				message: t('salary_scale_updated_successfully')
			});
		} catch (err) {
			const error = err as Errors & {errors?: Array<{error?: {message?: string}}>};
			if (Array.isArray(error?.errors) && error.errors.length > 0 && error.errors[0]?.error?.message) {
				setErrors({message: error.errors[0].error.message} as Errors);
			} else {
				setErrors(error as Errors);
			}
		} finally {
			setSubmitIsLoading(false);
		}
	};

	// Populate form with existing data when salary scale levels are loaded
	useEffect(() => {
		if (salaryScaleLevels && salaryScaleLevels.length > 0) {
			methods.reset({
				salaryScaleLevelsCounter: salaryScaleLevels.length,
				levels: salaryScaleLevels.map((level) => ({
					name: level.name,
					id: level._id,
					order: level.order
				}))
			});
		}
	}, [salaryScaleLevels, methods]);

	// Generate stepper steps from fields - use levels for name values
	const stepperSteps: IKbStepperTab[] = fields?.map((field, index) => ({
		_id: field?.id || `level-${index}`,
		label: t('level'),
		subLabel: field?.name ?? ''
	}));

	const disabledSubmitForm = levels?.some((level) => level.name === '');

	return {
		salaryScaleLevels: salaryScaleLevels || [],
		isLoading,
		isSubmitLoading,
		error,
		updateSalaryScaleLevels,
		methods,
		stepperSteps,
		fields,
		remove,
		append,
		disabledSubmitForm
	};
};
