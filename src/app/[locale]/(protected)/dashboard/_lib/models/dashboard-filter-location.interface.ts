import {ReadonlyURLSearchParams} from 'next/navigation';
import {FieldValues} from 'react-hook-form';
import {InputSchema} from '@bloovo/web-core/ui';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';

export interface IUseDashboardFilterLocation {
	onSegmentChange: ({inputName}: {inputName: string}) => void;
	getQueryParamsBasedOnTimeOptions: ({
		searchParams,
		additionalParams
	}: {
		searchParams: ReadonlyURLSearchParams;
		additionalParams?: FieldValues;
	}) => FieldValues;
	dashboardSelectedSegmentInputSchema: InputSchema[];
}

export interface IDashboardFilterLocationProps {
	isLoading: boolean;
	defaultInputData: IDashboardFilterByTimeDefaultInputData;
}
