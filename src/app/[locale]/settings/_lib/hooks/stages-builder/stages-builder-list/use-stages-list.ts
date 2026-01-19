'use client';

import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {Errors} from '@bloovo/web-core/models';
import {STAGES_BUILDER_APIS} from '@/app/[locale]/settings/_lib/constants/stages-builder/apis';
import {IStagesList} from '@settings/_lib/models/stages-builder/stage.interface';

export const useStagesList = (): {
	stagesData?: IStagesList;
	isLoading: boolean;
	error?: Errors | null;
	queryString: string;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');

	// Map 'term' to 'name' for API compatibility (Angular uses 'name' parameter)
	const term = params.get('term');
	if (term) {
		params.delete('term');
		params.set('name', term);
	}

	// Add sort and limit as per Angular implementation
	params.set('sort', 'order:asc');
	params.set('limit', '4000');

	const queryString = params.toString();

	const {
		data: stagesData,
		isLoading,
		error
	} = useKbFetch<IStagesList>({
		url: `${STAGES_BUILDER_APIS.GET_ALL_STAGES}?${queryString}`
	});

	return {
		stagesData,
		isLoading,
		error,
		queryString
	};
};
