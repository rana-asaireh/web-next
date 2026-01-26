import {useEffect, useMemo, useState} from 'react';
import {useTranslations} from 'next-intl';
import {useForm} from 'react-hook-form';
import {
	ISalaryScaleLevel,
	ISalaryScaleUnitFormValues,
	IUseSalaryScaleUnitFormProps,
	IUseSalaryScaleUnitFormReturn
} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {getSalaryScaleUnitFormSchema} from '@settings/_lib/utils/offer-settings/salary-scale-schema';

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
		approvers: [],
		parent: undefined,
		translations: {
			AR: {name: ''},
			EN: {name: ''}
		},
		name: ''
	};

	const inputSchemas = useMemo(
		() => getSalaryScaleUnitFormSchema({t, selectedParentUnit, selectedLevelIndex}),
		[selectedLevelIndex, opened, selectedParentUnit]
	);

	const methods = useForm<ISalaryScaleUnitFormValues>({defaultValues});
	const handleSelectedParentUnit = ({selectedLevel}: {selectedLevel?: string}) => {
		const levelIndex = Number(salaryScaleLevels.findIndex(({_id}) => _id === selectedLevel));
		setSelectedParentUnit(salaryScaleLevels[levelIndex - 1]);
		setSelectedLevelIndex(levelIndex);
	};
	const showParentUnitsList = () => {
		const selectedLevel = methods.getValues('level');
		handleSelectedParentUnit({selectedLevel});
		methods.setValue('parent', '');
	};
	const setSelectedUnitFormValues = () => {
		if (selectedUnit) {
			const {level, translations, approvers, name} = selectedUnit;
			handleSelectedParentUnit({selectedLevel: level});
			methods.reset({
				level,
				translations,
				approvers: approvers?.map((approver) => approver._id) || [],
				parent: selectedUnit.parent,
				name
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
	}, [opened]);

	return {
		methods,
		inputSchemas,
		title,
		submitLabel,
		showParentUnitsList
	};
};
