'use client';

import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {Errors} from '@bloovo/web-core/models';
import {STAGES_BUILDER_APIS} from '@settings/_lib/constants/stages-builder/stages-builder-list/apis';
import {STAGES_BUILDER_QUERY_KEYS} from '@settings/_lib/constants/stages-builder/stages-builder-list/constant';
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

	// Map 'filter' (from URL) to 'status' (for API) - Angular uses 'status' in API call
	const filter = params.get(STAGES_BUILDER_QUERY_KEYS.STATUS);
	if (filter) {
		params.delete(STAGES_BUILDER_QUERY_KEYS.STATUS);
		params.set('status', filter);
	} else {
		params.set('status', 'active');
	}

	// Map 'term' to 'name' for API compatibility (Angular uses 'name' parameter)
	const term = params.get(STAGES_BUILDER_QUERY_KEYS.TERM);
	if (term) {
		params.delete(STAGES_BUILDER_QUERY_KEYS.TERM);
		params.set('name', term);
	}

	// Add sort and limit as per Angular implementation
	params.set('sort', 'order:asc');
	params.set('limit', '4000');

	// Add template if exists
	const template = params.get(STAGES_BUILDER_QUERY_KEYS.TEMPLATE);
	if (template) {
		params.set('template', template);
	}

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
