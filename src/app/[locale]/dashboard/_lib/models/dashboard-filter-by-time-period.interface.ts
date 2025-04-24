import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {ReadonlyURLSearchParams} from 'next/navigation';
import {SetStateAction} from 'react';
import {FieldValues} from 'react-hook-form';

export interface IDashboardFilterByTimeDefaultInputData {
	yearsDropdown?: string[];
	minDate?: string;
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
