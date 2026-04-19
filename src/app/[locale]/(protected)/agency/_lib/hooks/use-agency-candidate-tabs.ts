import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {useTranslations} from 'use-intl';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import {IKbTab} from '@bloovo/web-core/ui';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {IAgencyCandidateTabsReturns} from '@agency/_lib/models/uploaded-job-applications.interface';

export const useAgencyCandidateTabs = (): IAgencyCandidateTabsReturns => {
	const router = useRouter();
	const searchParams = useSearchParams();
	const t = useTranslations('agency');
	const {settings: websiteSettings} = useWebsiteSettings();
	const isAgencyCandidateProtectedWorkFlow = websiteSettings?.apply_new_agency_work_flow ?? false;
	const pathname = usePathname();

	const params = new URLSearchParams(searchParams);
	const jobId = params.get('jobId') || '';
	const agencyId = params.get('agencyId') || '';

	const uploadedJobAgentCandidatesTabs = [
		{
			label: t('agency_candidates'),
			value: `${AGENCY_ROUTES.UPLOADED_JOB_APPLICATION_AGENCY_CANDIDATES}?jobId=${jobId}&agencyId=${agencyId}`
		},
		{
			label: t('agency_applications'),
			value: `${AGENCY_ROUTES.UPLOADED_JOB_APPLICATION}?jobId=${jobId}&agencyId=${agencyId}`
		}
	] as IKbTab[];
	const activeTab =
		uploadedJobAgentCandidatesTabs.find((tab) => pathname.includes(tab.value))?.value ||
		uploadedJobAgentCandidatesTabs[0]?.value;
	const handleChangeTab = ({value}: {value: string}) => {
		router.push(
			getRouteWithLocale({
				route: value
			})
		);
	};

	return {
		uploadedJobAgentCandidatesTabs,
		handleChangeTab,
		jobId,
		agencyId,
		isAgencyCandidateProtectedWorkFlow,
		activeTab
	};
};
