import {useEffect, useState} from 'react';
import {useTranslations} from 'next-intl';
import {useForm} from 'react-hook-form';
import {
	ISalaryScaleLevel,
	ISalaryScaleUnitFormValues,
	IUseSalaryScaleUnitFormProps,
	IUseSalaryScaleUnitFormReturn
} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {getSalaryScaleUnitFormSchema} from '@settings/_lib/utils/offer-settings/salary-scale/salary-scale-schema';

/**
 * Custom hook for managing salary scale unit form state and logic.
 * Handles form initialization, validation, parent options generation, and approvers search.
 */
export const useSalaryScaleUnitForm = ({
	selectedUnit,
	opened,
	salaryScaleLevels
}: IUseSalaryScaleUnitFormProps): IUseSalaryScaleUnitFormReturn => {
	const [selectedParentUnit, setSelectedParentUnit] = useState<ISalaryScaleLevel | null>(null);
	const [selectedLevelIndex, setSelectedLevelIndex] = useState<number>(-1);
	const t = useTranslations('salary_scale_structure');
	const isEditMode = !!selectedUnit;
	const title = isEditMode ? t('update_unit') : t('create_unit');
	const submitLabel = isEditMode ? t('update') : t('submit');
	const defaultValues = {
		level: '',
		unit_name_ar: '',
		unit_name_en: '',
		approvers: [],
		parent: ''
	};

	const inputSchemas = getSalaryScaleUnitFormSchema({t, selectedParentUnit, selectedLevelIndex});

	const methods = useForm<ISalaryScaleUnitFormValues>({defaultValues});
	const showParentUnitsList = () => {
		const selectedLevel = methods.getValues('level');
		const levelIndex = Number(salaryScaleLevels.findIndex(({_id}) => _id === selectedLevel));
		setSelectedParentUnit(salaryScaleLevels[levelIndex - 1]);
		setSelectedLevelIndex(levelIndex);
		methods.setValue('parent', '');
	};

	const setSelectedUnitFormValues = () => {
		if (selectedUnit) {
			const {level, translations, approvers} = selectedUnit;
			methods.reset({
				level: typeof level === 'string' ? level : level?._id || '',
				unit_name_ar: translations?.AR?.name || '',
				unit_name_en: translations?.EN?.name || '',
				approvers: approvers?.map((approver) => approver._id) || [],
				parent: selectedUnit.parent
			});
		} else {
			methods.reset(defaultValues);
		}
	};
	// Reset form when modal opens/closes or selectedUnit changes
	useEffect(() => {
		if (!opened) {
			methods.reset(defaultValues);

			return;
		}
		setSelectedUnitFormValues();
	}, [selectedUnit, opened]);

	return {
		methods,
		inputSchemas,
		title,
		submitLabel,
		showParentUnitsList
	};
};
