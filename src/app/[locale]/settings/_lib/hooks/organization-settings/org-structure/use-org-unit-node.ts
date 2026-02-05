import {useState, useMemo} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {
	IOrgUnit,
	IOrgUnitResponse,
	IUseOrgUnitNodeReturn
} from '@settings/_lib/models/org-structure/org-structure.interface';

export const useOrgUnitNode = ({
	orgUnit,
	allOrgUnits
}: {
	orgUnit: IOrgUnit;
	allOrgUnits: IOrgUnit[];
}): IUseOrgUnitNodeReturn => {
	const [isExpanded, setIsExpanded] = useState(false);
	const hasChildrenUnits = Number(orgUnit.number_of_children) > 0;

	const {data: childrenResponse, isLoading: isLoadingChildren} = useKbFetch<IOrgUnitResponse>({
		url: `${ORG_STRUCTURE_API_LINKS.GET_CHILDREN(orgUnit._id)}?limit=4000`,
		shouldHitApi: isExpanded && hasChildrenUnits
	});

	const childUnits = useMemo(() => {
		const initialChildren = allOrgUnits.filter((unit) => unit.parent === orgUnit._id);

		return initialChildren.length > 0 ? initialChildren : childrenResponse?.docs || [];
	}, [allOrgUnits, orgUnit._id, childrenResponse]);

	const shouldRenderChildren = isExpanded && hasChildrenUnits && childUnits.length > 0;

	const handleToggleExpand = async () => {
		setIsExpanded((prev) => !prev);
	};

	return {
		isExpanded,
		isLoadingChildren: !!isLoadingChildren,
		childUnits,
		hasChildrenUnits,
		shouldRenderChildren,
		handleToggleExpand
	};
};
