'use client';

import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {Errors} from '@bloovo/web-core/models';
import {STAGES_TEMPLATE_APIS} from '@settings/_lib/constants/stages-builder/stages-builder-list/apis';
import {IStagesTemplateList} from '@settings/_lib/models/stages-builder/stage.interface';

export const useStagesList = (): {
	stagesData?: IStagesTemplateList;
	isLoading: boolean;
	error?: Errors | null;
	queryString: string;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');

	// Map 'term' to 'query' for API compatibility (Angular uses 'query' parameter)
	const term = params.get('term');
	if (term) {
		params.delete('term');
		params.set('query', term);
	}

	// Map 'filter' from URL to 'status' for API compatibility (Angular uses 'filter' in URL but 'status' in API)
	const filter = params.get('filter');
	if (filter) {
		params.delete('filter');
		params.set('status', filter);
	}

	// Note: Angular does NOT pass 'sort' parameter for templates (only for main stages list)
	// Use a reasonable limit to enable pagination (matching folders module)
	if (!params.get('limit')) {
		params.set('limit', '10');
	}

	// Add template if exists
	const template = params.get('template');
	if (template) {
		params.set('template', template);
	}

	const queryString = params.toString();

	const {
		data: stagesData,
		isLoading,
		error
	} = useKbFetch<IStagesTemplateList>({
		url: `${STAGES_TEMPLATE_APIS.GET_ALL_Templates}?${queryString}`
	});

	return {
		stagesData,
		isLoading,
		error,
		queryString
	};
};
