'use client';

import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {Errors} from '@bloovo/web-core/models';
import {STAGES_TEMPLATE_APIS} from '@settings/_lib/constants/api';
import {IStagesTemplateList} from '@settings/_lib/models/stages-builder/stage.interface';

export const useStagesTemplateList = (): {
	stagesTemplateData?: IStagesTemplateList;
	isLoadingStagesTemplate: boolean;
	error?: Errors | null;
	queryString: string;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();
	const {
		data: stagesTemplateData,
		isLoading: isLoadingStagesTemplate,
		error
	} = useKbFetch<IStagesTemplateList>({
		url: `${STAGES_TEMPLATE_APIS.GET_ALL_TEMPLATES}?${queryString}`
	});

	return {
		stagesTemplateData,
		isLoadingStagesTemplate,
		error,
		queryString
	};
};
