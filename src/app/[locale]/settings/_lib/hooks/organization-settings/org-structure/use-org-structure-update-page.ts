import {useState, useEffect} from 'react';
import {useParams, useRouter} from 'next/navigation';
import {useTranslations} from 'next-intl';
import useOrgStructureDetails from './use-org-structure-details';
import useOrgUnits from './use-org-units';
import {useOrgUnitActions} from './use-org-unit-actions';
import {
	IOrgUnit,
	IOrgUnitPayload,
	IUseOrgStructureUpdatePageReturn
} from '@settings/_lib/models/org-structure/org-structure.interface';

const useOrgStructureUpdatePage = (): IUseOrgStructureUpdatePageReturn => {
	const t = useTranslations('org_structure_settings');
	const {id} = useParams();
	const orgId = id as string;
	const router = useRouter();

	const [modalOpened, setModalOpened] = useState(false);
	const [extraApproversModalOpened, setExtraApproversModalOpened] = useState(false);
	const [selectedUnit, setSelectedUnit] = useState<IOrgUnit | null>(null);
	const [selectedParentId, setSelectedParentId] = useState<string | null>(null);
	const [activeLevelId, setActiveLevelId] = useState<string>('');

	const {organization, isLoading: isOrgLoading} = useOrgStructureDetails({id: orgId});
	const {units, isLoading: isUnitsLoading} = useOrgUnits({levelId: activeLevelId});
	const {
		isLoading: isActionLoading,
		error: actionError,
		onAddUnit,
		onUpdateUnit,
		onDeleteUnit
	} = useOrgUnitActions({orgId});

	// Set initial active level to the first one
	useEffect(() => {
		if (organization?.levels && organization.levels.length > 0 && !activeLevelId) {
			setActiveLevelId(organization.levels[0]._id);
		}
	}, [organization, activeLevelId]);

	const handleLevelChange = (levelId: string) => {
		setActiveLevelId(levelId);
	};

	const handleAdd = (parentId: string | null) => {
		setSelectedUnit(null);
		setSelectedParentId(parentId);
		setModalOpened(true);
	};

	const handleEdit = (unit: IOrgUnit) => {
		setSelectedUnit(unit);
		setModalOpened(true);
	};

	const handleSubmit = async (payload: IOrgUnitPayload) => {
		if (selectedUnit) {
			await onUpdateUnit(selectedUnit._id, payload);
		} else {
			await onAddUnit(payload);
		}
		setModalOpened(false);
	};

	const handleCloseModal = () => {
		setModalOpened(false);
	};

	const handleOpenExtraApprovers = () => {
		setExtraApproversModalOpened(true);
	};

	const handleCloseExtraApprovers = () => {
		setExtraApproversModalOpened(false);
	};

	const handleEditOrg = () => {
		router.push(`/settings/org-structure/update?id=${orgId}`);
	};

	const parentUnitsOptions = units.map((unit) => ({value: unit._id, label: unit.name}));

	return {
		t,
		orgId,
		organization,
		units,
		isOrgLoading,
		isUnitsLoading,
		isActionLoading,
		modalOpened,
		extraApproversModalOpened,
		selectedUnit,
		selectedParentId,
		activeLevelId,
		parentUnitsOptions,
		levels: organization?.levels || [],
		actionError,
		handleLevelChange,
		handleAdd,
		handleEdit,
		handleSubmit,
		handleCloseModal,
		handleOpenExtraApprovers,
		handleCloseExtraApprovers,
		handleEditOrg,
		onDeleteUnit
	};
};

export default useOrgStructureUpdatePage;
