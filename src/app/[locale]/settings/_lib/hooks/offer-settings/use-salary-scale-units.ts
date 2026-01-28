import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {IkbWorkflowStepItem} from '@bloovo/web-core/ui';
import {
	ISalaryScaleLevel,
	ISalaryScaleUnit,
	ISalaryScaleUnitsModel,
	IUseSalaryScaleUnitsReturn
} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {useTranslations} from 'next-intl';
import {useRouter, useSearchParams} from 'next/navigation';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useEffect, useState} from 'react';
import {SALARY_SCALE_API_LINKS} from '@settings/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useDisclosure} from '@mantine/hooks';

export const useSalaryScaleUnits = (): IUseSalaryScaleUnitsReturn => {
	const [isModalOpened, {open: setIsModalOpen, close: setIsModalClose}] = useDisclosure(false);

	const router = useRouter();
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();
	queryString.replace('searchName', 'name');

	const t = useTranslations('salary_scale_structure');
	const {data: salaryScaleLevels} = useKbFetch<ISalaryScaleLevel[]>({
		url: SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_LEVELS
	});
	const [selectedLevel, setSelectedLevel] = useState<string>('');
	const [stepperSteps, setStepperSteps] = useState<IkbWorkflowStepItem[]>([]);
	const [selectedLevelIndex, setSelectedLevelIndex] = useState<number>(0);
	const [selectedUnit, setSelectedUnit] = useState<ISalaryScaleUnit | null>(null);
	const revalidateUnitsData = async () => {
		const selectedLevelId = getSelectedLevelId();
		setSelectedLevelIndex(getSelectedLevelIndex(selectedLevelId));
		setStepperSteps(getStepperSteps());
		setIsModalClose();
		setSelectedUnit(null);
	};
	useEffect(() => {
		setStepperSteps(getStepperSteps());
	}, [salaryScaleLevels]);
	// Initialize selectedLevel when levels data loads
	useEffect(() => {
		if (salaryScaleLevels?.length && !selectedLevel) {
			setSelectedLevel(salaryScaleLevels[0]._id);
			setSelectedLevelIndex(0);
		}
	}, [salaryScaleLevels, selectedLevel]);
	const handleLevelSelect = ({stageId}: {stageId: string}) => {
		setSelectedLevel(stageId);
		setSelectedLevelIndex(getSelectedLevelIndex(stageId));
	};
	// Fetch units by level
	const {data: units, isLoading: isLoadingUnits} = useKbFetch<ISalaryScaleUnitsModel>({
		url: `${SALARY_SCALE_API_LINKS.UPDATE_SALARY_SCALE_LEVELS}/${selectedLevel}/units?${queryString}`,
		shouldHitApi: !!selectedLevel
	});

	const unitsRequiredPermissions = {
		add: SETTINGS_OFFERS_PERMISSIONS.canCreateSalaryScaleUnits().requiredPermissions || [],
		deleteRestore: SETTINGS_OFFERS_PERMISSIONS.canDeleteSalaryScaleUnits().requiredPermissions || [],
		edit: SETTINGS_OFFERS_PERMISSIONS.canUpdateSalaryScaleUnits().requiredPermissions || []
	};

	// Generate stepper steps from levels (computed directly, no memoization needed)
	const getStepperSteps = (): IkbWorkflowStepItem[] => {
		if (salaryScaleLevels && salaryScaleLevels?.length > 0) {
			return (
				salaryScaleLevels?.map(({_id, name}) => ({
					subLabel: name,
					_id: _id,
					label: t('level')
				})) || []
			);
		} else {
			return [];
		}
	};
	// Determine selected level
	const getSelectedLevelIndex = (selectedLevelId: string) => {
		if (!salaryScaleLevels?.length || !selectedLevelId) return 0;
		const index = salaryScaleLevels.findIndex((l) => l._id === selectedLevelId);

		return index >= 0 ? index : 0;
	};
	const getSelectedLevelId = () => {
		return selectedLevel || salaryScaleLevels?.[0]?._id || '';
	};
	const handleEditStructure = () => {
		router.push(
			getRouteWithLocale({
				route: OFFER_SETTINGS_ROUTES.SALARY_SCALE_STRUCTURE
			})
		);
	};

	/** Opens modal for creating a new unit*/
	const handleOpenCreateModal = () => {
		setSelectedUnit(null);
		setIsModalOpen();
	};

	/** Opens modal for editing an existing unit*/
	const handleOpenEditModal = ({item}: {item: ISalaryScaleUnit}) => {
		setSelectedUnit(item);
		setIsModalOpen();
	};

	/** Closes the modal */
	const handleCloseModal = () => {
		setIsModalClose();
		setSelectedUnit(null);
	};

	return {
		unitsRequiredPermissions,
		handleEditStructure,
		handleOpenCreateModal,
		handleOpenEditModal,
		isModalOpened,
		handleCloseModal,
		units,
		selectedLevelId: getSelectedLevelId(),
		selectedLevelIndex,
		stepperSteps,
		handleLevelSelect,
		selectedLevel,
		selectedUnit,
		isLoadingUnits,
		revalidateUnitsData
	};
};
