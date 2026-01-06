import {useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {useForm} from 'react-hook-form';
import {
	ISalaryScaleUnitFormValues,
	IUseSalaryScaleUnitFormProps,
	IUseSalaryScaleUnitFormReturn
} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {getSalaryScaleUnitFormSchema} from '@settings/_lib/utils/salary-scale/salary-scale-unit-form-schema';

/**
 * Custom hook for managing salary scale unit form state and logic.
 * Handles form initialization, validation, parent options generation, and approvers search.
 */
export const useSalaryScaleUnitForm = ({
	selectedUnit,
	opened
}: IUseSalaryScaleUnitFormProps): IUseSalaryScaleUnitFormReturn => {
	const t = useTranslations('salary_scale_structure');
	const isEditMode = !!selectedUnit;
	const title = isEditMode ? t('update_unit') : t('create_unit');
	const submitLabel = isEditMode ? t('update') : t('submit');
	const defaultValues = {
		level: '',
		unit_name_ar: '',
		unit_name_en: '',
		approvers: []
	};
	const methods = useForm<ISalaryScaleUnitFormValues>({defaultValues});

	// Reset form when modal opens/closes or selectedUnit changes
	useEffect(() => {
		if (!opened) {
			methods.reset(defaultValues);

			return;
		}

		if (selectedUnit) {
			const {level, translations, approvers} = selectedUnit;
			methods.reset({
				level: typeof level === 'string' ? level : level?._id || '',
				unit_name_ar: translations?.AR?.name || '',
				unit_name_en: translations?.EN?.name || '',
				approvers: approvers?.map((approver) => approver._id) || []
			});
		} else {
			methods.reset(defaultValues);
		}
	}, [selectedUnit, opened]);

	const inputSchemas = getSalaryScaleUnitFormSchema({t});

	return {
		methods,
		inputSchemas,
		title,
		submitLabel
	};
};
