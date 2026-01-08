import {useState, useEffect} from 'react';
import {useSearchParams, useRouter} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SALARY_SCALE_API_LINKS} from '@settings/_lib/constants/api';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {
	ISalaryScaleLevel,
	ISalaryScaleUnit,
	ISalaryScaleUnitsModel,
	ISalaryScaleUnitFormValues,
	IUseSalaryScaleUnitsReturn,
	ISalaryScaleUnitSubmitPayload
} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {SalaryScaleUnitActionsType} from '@settings/_lib/models/offer-settings/salary-scale.types';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useDisclosure} from '@mantine/hooks';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

/**
 * Custom hook for managing salary scale units.
 * Handles fetching levels, units by level, CRUD operations, and level selection.
 *
 * @returns {IUseSalaryScaleUnitsReturn} Object containing salary scale units data and operations.
 */
export const useSalaryScaleUnits = (): IUseSalaryScaleUnitsReturn => {
	const t = useTranslations('salary_scale_structure');
	const router = useRouter();
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');

	const queryString = params.toString();

	const [isModalOpened, {open: setIsModalOpen, close: setIsModalClose}] = useDisclosure(false);
	const [selectedUnit, setSelectedUnit] = useState<ISalaryScaleUnit | null>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [stepperSteps, setStepperSteps] = useState<
		{
			subLabel: string;
			_id: string;
			label: string;
		}[]
	>([]);
	const [selectedLevel, setSelectedLevel] = useState<string>('');
	const [selectedLevelIndex, setSelectedLevelIndex] = useState<number>(0);
	const {setErrors, error, resetErrors} = useError();
	const revalidateDataURL = [
		`${SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_UNITS_BY_LEVEL.replace('[levelId]', selectedLevel)}?${queryString}`,
		`${SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_LEVELS}`
	];
	// Fetch salary scale levels
	const {data: salaryScaleLevels, isLoading: isLoadingLevels} = useKbFetch<ISalaryScaleLevel[]>({
		url: `${SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_LEVELS}`
	});
	// Fetch units by level
	const {data: units, isLoading: isLoadingUnits} = useKbFetch<ISalaryScaleUnitsModel>({
		url: `${SALARY_SCALE_API_LINKS.UPDATE_SALARY_SCALE_LEVELS}/${selectedLevel}/units?${queryString}`,
		shouldHitApi: !!selectedLevel
	});

	// Determine selected level
	const getSelectedLevelIndex = (selectedLevelId: string) => {
		if (!salaryScaleLevels?.length || !selectedLevelId) return 0;
		const index = salaryScaleLevels.findIndex((l) => l._id === selectedLevelId);

		return index >= 0 ? index : 0;
	};
	const getSelectedLevelId = () => {
		if (selectedLevel && salaryScaleLevels?.find((l) => l._id === selectedLevel)) {
			return selectedLevel;
		}

		return salaryScaleLevels?.[0]?._id || '';
	};
	// Initialize selectedLevel when levels data loads
	useEffect(() => {
		if (salaryScaleLevels?.length && !selectedLevel) {
			setSelectedLevel(salaryScaleLevels[0]._id);
			setSelectedLevelIndex(0);
		}
	}, [salaryScaleLevels, selectedLevel]);

	// Generate stepper steps from levels (computed directly, no memoization needed)
	const getStepperSteps = () => {
		const salaryScaleLevelsData =
			salaryScaleLevels?.map((level) => ({
				subLabel: level?.name || 'Level',
				_id: level._id,
				label: t('level')
			})) || [];
		setStepperSteps(salaryScaleLevelsData);
	};
	useEffect(() => {
		if (salaryScaleLevels && salaryScaleLevels?.length > 0) getStepperSteps();
	}, [salaryScaleLevels]);

	const handleLevelSelect = ({stageId}: {stageId: string}) => {
		setSelectedLevel(stageId);
	};

	const transformFormToPayload = (data: ISalaryScaleUnitFormValues): ISalaryScaleUnitSubmitPayload => {
		return {
			level: data.level,
			name: data.unit_name_en,
			translations: {
				AR: {
					name: data.unit_name_ar
				},
				EN: {
					name: data.unit_name_en
				}
			},
			parent: data.parent,
			...(data.approvers?.length && {approvers: data.approvers})
		};
	};

	const revalidateUnitsData = async () => {
		const selectedLevelId = getSelectedLevelId();
		setSelectedLevelIndex(getSelectedLevelIndex(selectedLevelId));
		getStepperSteps();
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
						`${SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_UNITS_BY_LEVEL.replace('[levelId]', selectedLevel)}?${queryString}`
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
						`${SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_UNITS_BY_LEVEL.replace('[levelId]', selectedLevel)}?${queryString}`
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
	const getSuccessMessage = ({
		actionType,
		unitName
	}: {
		actionType: SalaryScaleUnitActionsType;
		unitName?: string;
	}): string => {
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
		actionType: SalaryScaleUnitActionsType;
		item?: ISalaryScaleUnit;
	}) => {
		resetErrors();
		setIsSubmitting(true);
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
					unitName: formValue?.unit_name_en
				})
			});
			await revalidateUnitsData();
			setIsModalClose();
			setSelectedUnit(null);
		} catch (err) {
			setErrors(err as Errors);
		} finally {
			setIsSubmitting(false);
		}
	};

	const unitsRequiredPermissions = {
		add: SETTINGS_OFFERS_PERMISSIONS.canCreateSalaryScaleUnits().requiredPermissions || [],
		deleteRestore: SETTINGS_OFFERS_PERMISSIONS.canDeleteSalaryScaleUnits().requiredPermissions || [],
		edit: SETTINGS_OFFERS_PERMISSIONS.canUpdateSalaryScaleUnits().requiredPermissions || []
	};
	const handleEditStructure = () => {
		router.push(
			getRouteWithLocale({
				route: OFFER_SETTINGS_ROUTES.SALARY_SCALE_STRUCTURE
			})
		);
	};

	/**
	 * Opens modal for creating a new unit
	 */
	const handleOpenCreateModal = () => {
		setSelectedUnit(null);
		setIsModalOpen();
	};

	/**
	 * Opens modal for editing an existing unit
	 */
	const handleOpenEditModal = ({item}: {item: ISalaryScaleUnit}) => {
		setSelectedUnit(item);
		setIsModalOpen();
	};

	/**
	 * Closes the modal
	 */
	const handleCloseModal = () => {
		setIsModalClose();
		setSelectedUnit(null);
		resetErrors();
	};

	return {
		salaryScaleLevels: salaryScaleLevels || [],
		units,
		selectedLevelIndex,
		isLoadingLevels,
		isLoadingUnits,
		isSubmitting,
		error,
		stepperSteps,
		handleLevelSelect,
		onSubmit,
		unitsRequiredPermissions,
		handleEditStructure,
		handleOpenCreateModal,
		handleOpenEditModal,
		isModalOpened,
		handleCloseModal,
		selectedUnit,
		selectedLevelId: getSelectedLevelId(),
		revalidateDataURL
	};
};
