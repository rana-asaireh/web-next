import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {formatDashboardDateParams} from '@dashboard/_lib/utils/dashboard';

export const buildLastStageStatusQueryString = ({
	searchParams,
	templateId
}: {
	searchParams: URLSearchParams;
	templateId?: string;
}): string => {
	const params = Object.fromEntries(formatDashboardDateParams(searchParams).entries());
	if (templateId) {
		params['last_stage_status_template'] = templateId;
	}

	return convertSearchParamsToQueryString({searchParams: params});
};
