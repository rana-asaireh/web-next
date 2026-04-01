'use client';

import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {APPLICATION_STAGES_APIS} from '@settings/_lib/constants/api';
import {IUseStagesListReturn, IStagesListResponse} from '@settings/_lib/models/stages-builder/stage.interface';

export const useStagesList = ({templateId}: {templateId?: string} = {}): IUseStagesListReturn => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);

	if (!params.get('page')) params.set('page', '1');
	if (!params.get('limit')) params.set('limit', '4000');
	if (!params.get('sort')) params.set('sort', 'order:asc');
	if (templateId) params.set('template', templateId);

	const queryString = params.toString();

	const {
		data: stagesData,
		isLoading,
		error
	} = useKbFetch<IStagesListResponse>({
		url: `${APPLICATION_STAGES_APIS.GET_ALL}?${queryString}`
	});

	return {
		stagesData,
		isLoading,
		error
	};
};
