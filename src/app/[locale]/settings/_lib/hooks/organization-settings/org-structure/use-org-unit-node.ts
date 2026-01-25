import {useState} from 'react';
import {kbFetch} from '@bloovo/web-core/utils';
import {ORG_STRUCTURE_UNIT_API_LINKS} from '@settings/_lib/constants/api';
import {
	IOrgUnit,
	IOrgUnitResponse,
	IUseOrgUnitNodeReturn
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {getFieldId} from '@settings/_lib/utils/org-structure/org-structure';

export const useOrgUnitNode = ({
	orgUnit,
	allOrgUnits
}: {
	orgUnit: IOrgUnit;
	allOrgUnits: IOrgUnit[];
}): IUseOrgUnitNodeReturn => {
	const [isExpanded, setIsExpanded] = useState(false);
	const [isLoadingChildren, setIsLoadingChildren] = useState(false);
	const [fetchedChildren, setFetchedChildren] = useState<IOrgUnit[]>([]);

	// Combine initial children (if any from allOrgUnits props) with fetched children
	// If allOrgUnits is passed (e.g. from parent page), we might already have children locally.
	const initialChildren = allOrgUnits.filter(
		(unit) =>
			getFieldId({field: unit.parent_id}) === orgUnit._id || getFieldId({field: unit.parent}) === orgUnit._id
	);
	const childUnits = initialChildren.length > 0 ? initialChildren : fetchedChildren;

	const hasChildren = (orgUnit.number_of_children || 0) > 0;
	const shouldRenderChildren = childUnits.length > 0;

	const handleToggleExpand = async () => {
		if (isExpanded) {
			setIsExpanded(false);

			return;
		}

		if (childUnits.length > 0) {
			setIsExpanded(true);

			return;
		}

		if (hasChildren) {
			setIsLoadingChildren(true);
			try {
				const response = await kbFetch<IOrgUnitResponse>(
					`${ORG_STRUCTURE_UNIT_API_LINKS.GET_CHILDREN(orgUnit._id)}?limit=4000`
				);

				if (response?.docs) {
					setFetchedChildren(response.docs);
				}
			} finally {
				setIsLoadingChildren(false);
				setIsExpanded(true);
			}
		}
	};

	return {
		isExpanded,
		isLoadingChildren,
		childUnits,
		hasChildren,
		shouldRenderChildren,
		handleToggleExpand
	};
};
