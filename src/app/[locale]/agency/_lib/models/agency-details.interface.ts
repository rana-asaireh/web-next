import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {IAgency} from '@agency/_lib/models/agency.interface';
import {IKbTab} from '@bloovo/web-core/ui';

export interface IAgencyDetailsProps {
	agencyId: string;
	router: AppRouterInstance;
}
export interface IAgencyDetailsStatistics {
	profiles_uploaded: number;
	job_applications_uploaded: number;
	jobs_assigned: number;
	jobs_active: number;
}
export interface IAgencyDetailsReturn {
	agency: IAgency | null;
	handleChangeTab: ({value}: {value: string}) => void;
	agencyTabs: IKbTab[];
	statistics?: IAgencyDetailsStatistics | null;
}
