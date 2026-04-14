import {useState, useEffect} from 'react';
import {useParams, useRouter, useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useOrgUnitActions} from './use-org-unit-actions';
import {
	IOrgStructure,
	IOrgUnit,
	IOrgUnitPayload,
	IOrgUnitResponse,
	IUseOrgStructureUpdatePageReturn
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {formatOrgUnitsToOptions} from '@settings/_lib/utils/org-structure/org-structure';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

const useOrgStructureUpdatePage = (): IUseOrgStructureUpdatePageReturn => {
	const t = useTranslations('org_structure_settings');
	const {id} = useParams();
	const orgId = id as string;
	const router = useRouter();
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.set('page', '1');
	const queryString = params.toString();
	const [modalOpened, setModalOpened] = useState(false);
	const [extraApproversModalOpened, setExtraApproversModalOpened] = useState(false);
	const [selectedUnit, setSelectedUnit] = useState<IOrgUnit | null>(null);
	const [selectedParentId, setSelectedParentId] = useState<string | null>(null);
	const [activeLevelId, setActiveLevelId] = useState<string>('');

	const {data: organization, isLoading: isOrgLoading} = useKbFetch<IOrgStructure>({
		url: ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE_BY_ID(orgId)
	});
	const {data, isLoading: isUnitsLoading} = useKbFetch<IOrgUnitResponse>({
		url: `${ORG_STRUCTURE_API_LINKS.GET_UNITS_BY_LEVEL(activeLevelId)}?${queryString}`,
		shouldHitApi: !!activeLevelId
	});
	const units = data?.docs || [];
	const {
		isLoading: isActionLoading,
		error: actionError,
		onAddUnit,
		onUpdateUnit,
		onDeleteUnit
	} = useOrgUnitActions({orgId});

	// Set initial active level to the first one
	useEffect(() => {
		if (organization?.levels && !!organization.levels.length && !activeLevelId) {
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

	const handleSubmit = async (payload: IOrgUnitPayload): Promise<boolean> => {
		let success: boolean;
		if (selectedUnit) {
			success = await onUpdateUnit(selectedUnit._id, payload);
		} else {
			success = await onAddUnit(payload);
		}
		if (success) {
			setModalOpened(false);
		}

		return success;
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

	const parentUnitsOptions = formatOrgUnitsToOptions({data: units});

	return {
		t,
		orgId,
		organization,
		units,
		unitsPages: data?.totalPages || 1,
		unitsPage: data?.page || 1,
		unitsTotalDocs: data?.totalDocs || 0,
		queryString,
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
