import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {IOrgStructure} from '@settings/_lib/models/org-structure/org-structure.interface';

const useOrgStructureDetails = ({
	id
}: {
	id: string;
}): {
	organization: IOrgStructure | undefined;
	isLoading: boolean;
} => {
	const {data: organization, isLoading} = useKbFetch<IOrgStructure>({
		url: ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE_BY_ID(id)
	});

	return {
		organization,
		isLoading
	};
};

export default useOrgStructureDetails;
