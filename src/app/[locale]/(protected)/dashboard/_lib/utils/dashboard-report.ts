import {cloneSearchParams} from '@core-adapter/_lib/utils/general';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {removeNullableFields} from './dashboard';

export const buildDashboardReportQueryString = ({
	searchParams,
	jobStatus,
	vacancy_analysis_type,
	vacancy_analysis_year,
	currentDate,
	stageTemplate
}: {
	searchParams: URLSearchParams;
	jobStatus?: string;
	vacancy_analysis_type?: string;
	vacancy_analysis_year?: string;
	currentDate: string;
	stageTemplate?: string;
}): string => {
	const additionalParams = removeNullableFields({
		fields: {
			jobStatus,
			vacancy_analysis_type,
			vacancy_analysis_year,
			currentDate,
			stage_template: stageTemplate
		}
	});
	const formattedSearchParams = cloneSearchParams({searchParams});

	return new URLSearchParams({
		...Object.fromEntries(formattedSearchParams.entries()),
		...(additionalParams as Record<string, string>)
	}).toString();
};

export const getDashboardReportEndpoint = ({queryString}: {queryString: string}): string => {
	return `${API_LINKS.DASHBOARD_REPORT}?${queryString}`;
};
