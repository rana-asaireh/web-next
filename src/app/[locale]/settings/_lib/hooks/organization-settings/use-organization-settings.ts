import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {IOrgStructureResponse} from '@settings/_lib/models/org-structure/org-structure.interface';
import {useSearchParams} from 'next/navigation';

const useOrganizationSettings = (): {
	orgStructures: IOrgStructureResponse | undefined;
	isLoading: boolean;
} => {
	const searchParams = useSearchParams();
	const page = searchParams.get('page') ?? '1';
	const params = new URLSearchParams(searchParams.toString());
	params.delete('page');

	const restQueryString = params.toString() ? `&${params.toString()}` : '';

	const {data: orgStructures, isLoading} = useKbFetch<IOrgStructureResponse>({
		url: `${ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE}?page=${page}${restQueryString}&sort=created_at:desc`
	});

	return {
		orgStructures,
		isLoading
	};
};

export default useOrganizationSettings;
