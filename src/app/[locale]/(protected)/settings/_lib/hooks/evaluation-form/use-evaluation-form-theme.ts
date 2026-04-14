import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {EVALUATION_FORM_API_LINKS} from '@settings/_lib/constants/api';
import {Errors} from '@bloovo/web-core/models';
import {IEvaluationFormThemeList} from '@settings/_lib/models/evaluation-form.interface';

export const useEvaluationFormTheme = (): {
	themesData?: IEvaluationFormThemeList;
	isLoading: boolean;
	error?: Errors | null;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	if (!params.get('status')) params.append('status', 'active');
	const queryString = params.toString();

	const {
		data: themesData,
		isLoading,
		error
	} = useKbFetch<IEvaluationFormThemeList>({
		url: `${EVALUATION_FORM_API_LINKS.GET_ALL_THEMES}?${queryString}`
	});

	return {
		themesData,
		isLoading,
		error
	};
};
