import {TBreakdownType} from '@dashboard/_lib/models/dashboard-job-requisitions.interface';

export const BREAKDOWN_TITLE_KEY_MAP: Record<TBreakdownType, string> = {
	org_structure: 'by_org_structure',
	country: 'by_country',
	budgeted_salary: 'by_budgeted_salary'
};
