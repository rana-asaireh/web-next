import {IJobDetailStat} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';

export const DEFAULT_JOB_DETAILS_STATS: IJobDetailStat[] = [
	{id: 'total-requested', isHidden: false},
	{id: 'total-successful', isHidden: false},
	{id: 'total-published', isHidden: false},
	{id: 'total-on-balance', isHidden: false},
	{id: 'total-on-hold', isHidden: false},
	{id: 'total-cancelled', isHidden: false},
	{id: 'total-transfer', isHidden: false},
	{id: 'total-sourcing', isHidden: false},
	{id: 'total-open-vacancies', isHidden: false},
	{id: 'total-referred', isHidden: false}
];
