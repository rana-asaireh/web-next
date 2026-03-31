import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {EVALUATION_FORM_API_LINKS} from '@settings/_lib/constants/api';
import {IEvaluationFormList} from '@settings/_lib/models/evaluation-form.interface';
import {Errors} from '@bloovo/web-core/models';

export const useEvaluationFormList = (): {
	evaluationFormsData?: IEvaluationFormList;
	isLoading: boolean;
	error?: Errors | null;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const {
		data: evaluationFormsData,
		isLoading,
		error
	} = useKbFetch<IEvaluationFormList>({
		url: `${EVALUATION_FORM_API_LINKS.GET_ALL}?${queryString}`
	});

	return {
		evaluationFormsData,
		isLoading,
		error
	};
};
