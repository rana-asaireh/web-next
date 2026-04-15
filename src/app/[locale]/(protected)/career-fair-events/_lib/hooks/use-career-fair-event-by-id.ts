'use client';

import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {CAREER_FAIR_EVENTS_API_LINKS} from '@career/_lib/constants/apis';
import {ICareerFairEvent} from '@career/_lib/models/career-fair-events.interface';
import {IUseKbFetchResponse} from '@bloovo/web-core/models';

export const useCareerFairEventById = ({
	id,
	queryString
}: {
	id: string;
	queryString?: string;
}): IUseKbFetchResponse<ICareerFairEvent> => {
	return useKbFetch<ICareerFairEvent>({
		url: `${CAREER_FAIR_EVENTS_API_LINKS.GET_BY_ID(id)}${queryString ? `?${queryString}` : ''}`
	});
};
