import {InputSchema} from '@bloovo/web-core/ui';
import {ReadonlyURLSearchParams} from 'next/navigation';
import {SetStateAction} from 'react';
import {FieldValues} from 'react-hook-form';

export interface IDashboardFilterByTimeDefaultInputData {
	yearsDropdown?: string[];
	minDate?: string;
	keysMap?: {
		dateFrom?: string;
		dateTo?: string;
		yearly?: string;
		timeFrame?: string;
	};
}

export interface IUseDashboardFilterByTimePeriod {
	onSegmentChange: ({inputName}: {inputName: string}) => void;
	getQueryParamsBasedOnTimeOptions: ({
		searchParams,
		additionalParams
	}: {
		searchParams: ReadonlyURLSearchParams;
		additionalParams?: FieldValues;
	}) => SetStateAction<FieldValues>;
	dashboardSelectedSegmentInputSchema: InputSchema[];
}
export enum DashboardFilterByTimePeriodInputKeyType {
	Application = 'Application',
	Location = 'Location'
}
