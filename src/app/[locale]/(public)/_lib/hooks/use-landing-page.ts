import useJbFetch from '@hooks/use-jb-fetch';
import {Errors} from '@/core/models/error.class';
import {DYNAMIC_PAGE_TEMPLATES_API} from '../constants/apis';

export const useLandingPage = (): {
	data: string | undefined;
	error: Errors | null;
} => {
	const {data, error} = useJbFetch<{template: string}>({
		url: DYNAMIC_PAGE_TEMPLATES_API
	});

	return {
		data: data?.template,
		error
	};
};
