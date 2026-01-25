import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ORG_STRUCTURE_UNIT_API_LINKS} from '@settings/_lib/constants/api';
import {IOrgUnit, IOrgUnitResponse} from '@settings/_lib/models/org-structure/org-structure.interface';

const useOrgUnits = ({
	levelId
}: {
	levelId: string;
}): {
	units: IOrgUnit[];
	isLoading: boolean;
} => {
	const {data: unitsData, isLoading} = useKbFetch<IOrgUnitResponse>({
		url: `${ORG_STRUCTURE_UNIT_API_LINKS.GET_UNITS_BY_LEVEL(levelId)}?limit=4000`,
		shouldHitApi: !!levelId
	});

	return {
		units: unitsData?.docs || [],
		isLoading
	};
};

export default useOrgUnits;
