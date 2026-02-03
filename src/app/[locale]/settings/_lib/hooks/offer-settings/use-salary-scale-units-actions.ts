import {useTransition} from 'react';
import {useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {SALARY_SCALE_API_LINKS} from '@settings/_lib/constants/api';
import {
	ISalaryScaleUnit,
	ISalaryScaleUnitFormValues,
	ISalaryScaleUnitSubmitPayload,
	IUseSalaryScaleUnitsActionReturn
} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ActionsType} from '@users/_lib/models/users-group/users-group.types';
import {useSalaryScaleStructure} from '@settings/_lib/hooks/offer-settings/use-salary-scale-structure';

/**
 * Custom hook for managing salary scale units.
 * Handles fetching levels, units by level, CRUD operations, and level selection.
 *
 * @returns {IUseSalaryScaleUnitsReturn} Object containing salary scale units data and operations.
 */
export const useSalaryScaleUnitsActions = ({
	selectedUnit,
	selectedLevel,
	revalidateUnitsData
}: {
	selectedUnit: ISalaryScaleUnit | null;
	selectedLevel: string;
	revalidateUnitsData: () => Promise<void>;
}): IUseSalaryScaleUnitsActionReturn => {
	const t = useTranslations('salary_scale_structure');
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();
	queryString.replace('searchName', 'name');
	const revalidateDataURL = [
		`${SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_UNITS_BY_LEVEL({levelId: selectedLevel})}?${queryString}`,
		`${SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_LEVELS}`
	];
	const {salaryScaleLevels, isLoading: isLoadingLevels} = useSalaryScaleStructure();
	const [isSubmitting, setIsSubmitting] = useTransition();
	const {setErrors, error, resetErrors} = useError();

	const transformFormToPayload = (data: ISalaryScaleUnitFormValues): ISalaryScaleUnitSubmitPayload => {
		const {approvers, parent} = data;

		return {
			...data,
			name: data.translations.EN.name,
			...(parent ? {parent} : {parent: undefined}),
			...(approvers?.length && {approvers})
		};
	};
	/**
	 * Returns an object containing all salary scale unit actions.
	 */
	const salaryScaleUnitActions = () => {
		return {
			create: async ({formValue}: {formValue: ISalaryScaleUnitFormValues}) => {
				const payload = transformFormToPayload(formValue);
				await kbFetch(SALARY_SCALE_API_LINKS.CREATE_SALARY_SCALE_UNITS, {
					method: 'POST',
					payload
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [
						`${SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_UNITS_BY_LEVEL({levelId: selectedLevel})}?${queryString}`,
						SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_LEVELS
					]
				});
			},
			update: async ({formValue, unitId}: {formValue: ISalaryScaleUnitFormValues; unitId: string}) => {
				const payload = transformFormToPayload(formValue);
				await kbFetch(SALARY_SCALE_API_LINKS.UPDATE_SALARY_SCALE_UNITS(unitId), {
					method: 'PUT',
					payload
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [
						`${SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_UNITS_BY_LEVEL({levelId: selectedLevel})}?${queryString}`,
						SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_LEVELS
					]
				});
			},
			delete: async ({item}: {item: ISalaryScaleUnit}) => {
				await kbFetch(SALARY_SCALE_API_LINKS.DELETE_SALARY_SCALE_UNITS(item._id, false), {
					method: 'DELETE'
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: revalidateDataURL,
					revalidate: true
				});
			},
			restore: async ({item}: {item: ISalaryScaleUnit}) => {
				await kbFetch(SALARY_SCALE_API_LINKS.DELETE_SALARY_SCALE_UNITS(item._id, true), {
					method: 'DELETE'
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: revalidateDataURL,
					revalidate: true
				});
			}
		};
	};

	/**
	 * Returns the appropriate success message based on action type.
	 */
	const getSuccessMessage = ({actionType, unitName}: {actionType: ActionsType; unitName: string}): string => {
		switch (actionType) {
			case 'create':
				return t('unit_created_successfully', {unitName});
			case 'update':
				return t('unit_updated_successfully', {unitName});
			case 'delete':
				return t('unit_deleted_successfully', {unitName});
			case 'restore':
				return t('unit_restored_successfully', {unitName});
		}
	};

	/**
	 * Unified submit handler for create, update, delete, and restore actions.
	 */
	const onSubmit = async ({
		formValue,
		actionType,
		item
	}: {
		formValue?: ISalaryScaleUnitFormValues;
		actionType: ActionsType;
		item?: ISalaryScaleUnit;
	}) => {
		resetErrors();
		setIsSubmitting(async () => {
			try {
				const actions = salaryScaleUnitActions();
				switch (actionType) {
					case 'create':
						if (formValue) {
							await actions.create({formValue});
						}
						break;
					case 'update':
						if (formValue && selectedUnit) {
							await actions.update({formValue, unitId: selectedUnit._id});
						}
						break;
					case 'delete':
						if (item) {
							await actions.delete({item});
						}
						break;
					case 'restore':
						if (item) {
							await actions.restore({item});
						}
						break;
				}

				showSuccessToast({
					message: getSuccessMessage({
						actionType,
						unitName: formValue?.translations.EN.name || ''
					})
				});
				await revalidateUnitsData();
				resetErrors();
			} catch (err) {
				setErrors(err as Errors);
			}
		});
	};

	return {
		salaryScaleLevels: salaryScaleLevels || [],
		isLoadingLevels,
		isSubmitting,
		error,
		onSubmit,
		revalidateDataURL
	};
};
