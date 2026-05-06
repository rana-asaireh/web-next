import {useSearchParams} from 'next/navigation';
import {useState} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {kbFetch, showDangerToast, showSuccessToast} from '@bloovo/web-core/utils';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {
	resolveCandidateAnalyticsParams,
	getCandidateExportApiUrl
} from '@dashboard/_lib/utils/dashboard-candidate-analytics';
import {cloneSearchParams} from '@core-adapter/_lib/utils/general';
import {
	IUseDashboardCandidateExport,
	CandidateExportType
} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';

export const useDashboardCandidateExport = (): IUseDashboardCandidateExport => {
	const [loading, setLoading] = useState(false);
	const t = useTranslations('dashboard');
	const searchParams = useSearchParams();
	const {control} = useFormContext<IDashboardFormData>();
	const candidate_year = useWatch({name: 'candidate_year', control});
	const recent_reg_filters = useWatch({
		name: [
			'recent_reg_education',
			'recent_reg_date_from',
			'recent_reg_date_to',
			'recent_reg_nationality',
			'recent_reg_country',
			'recent_reg_city'
		],
		control
	});

	const exportCandidateData = async (type: CandidateExportType): Promise<void> => {
		try {
			setLoading(true);
			const isRecentReg = type === 'recent_registrations';
			const apiUrl = getCandidateExportApiUrl({type});
			const queryString = convertSearchParamsToQueryString({
				searchParams: resolveCandidateAnalyticsParams({
					searchParams: cloneSearchParams({searchParams}),
					candidate_year: candidate_year as string,
					isRecentReg,
					recent_reg_filters
				})
			});

			await kbFetch(`${apiUrl}?${queryString}`);

			showSuccessToast({
				title: t('generate_report'),
				message: t('generate_report_description'),
				t
			});
		} catch (error: unknown) {
			showDangerToast({
				title: (error as Error)?.message || t('error_exporting'),
				message: ''
			});
		} finally {
			setLoading(false);
		}
	};

	return {loading, exportCandidateData};
};

export default useDashboardCandidateExport;
