import {IJobDetailStat} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';

export const DEFAULT_JOB_DETAILS_STATS: IJobDetailStat[] = [
	{key: 'total-requested', isHidden: false},
	{key: 'total-successful', isHidden: false},
	{key: 'total-published', isHidden: false},
	{key: 'total-on-balance', isHidden: false},
	{key: 'total-on-hold', isHidden: false},
	{key: 'total-cancelled', isHidden: false},
	{key: 'total-transfer', isHidden: false},
	{key: 'total-sourcing', isHidden: false},
	{key: 'total-open-vacancies', isHidden: false},
	{key: 'total-referred', isHidden: false}
];
