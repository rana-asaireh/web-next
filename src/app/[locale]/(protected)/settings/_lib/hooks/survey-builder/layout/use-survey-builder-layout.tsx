import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {Errors} from '@bloovo/web-core/models';
import {ISurveyBuilderLayoutList} from '@/app/[locale]/(protected)/settings/_lib/models/survey-builder-layout.interface';

export const useSurveyBuilderLayoutsList = (): {
	layoutsData?: ISurveyBuilderLayoutList;
	isLoading: boolean;
	error?: Errors | null;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	if (!params.get('status')) params.append('status', 'active');
	const queryString = params.toString();

	const {
		data: layoutsData,
		isLoading,
		error
	} = useKbFetch<ISurveyBuilderLayoutList>({
		url: `${SURVEY_BUILDER_API_LINKS.GET_ALL_LAYOUTS}?${queryString}`
	});

	return {
		layoutsData,
		isLoading,
		error
	};
};
