export type {IRecruitmentProcessResponse};
import type {ReactNode} from 'react';
import {IRecruitmentProcessResponse} from '@dashboard/_lib/models/dashboard-funnel-analytics.type';
import {FunnelAnalyticsType} from './dashboard.type';

export interface IFunnelAnalyticsItem {
	_id?: string;
	name: string;
	count?: number;
	percentage?: number;
	order?: number;
	rejected?: number;
	total_applications?: number;
	translations?: Record<string, {name?: string}>;
}

export interface IDashboardFunnelSubCardProps {
	title: string;
	children: ReactNode;
}

export interface IDashboardFunnelBarProps {
	item: IFunnelItem;
	index: number;
	isLast: boolean;
}

export interface IDashboardFunnelBarsSectionProps {
	funnelData: IFunnelItem[];
	isLoading: boolean;
	noDataLabel: string;
}

export interface IDashboardFunnelProcessSectionProps {
	processData: IProcessItem[];
	isLoading: boolean;
	noDataLabel: string;
}

export interface IDashboardFunnelMetricsSectionProps {
	funnelData: IFunnelItem[];
	isLoading: boolean;
	noDataLabel: string;
}

export interface IFunnelItem {
	label: string;
	count: number;
	percentage: number;
	order?: number;
	rejected: number;
}

export interface IProcessItem {
	label: string;
	avg_days: string;
}

export interface IUseDashboardFunnelAnalytics {
	funnelData: IFunnelItem[];
	processData: IProcessItem[];
	isLoading: boolean;
	exportUrl: string | null;
}

export interface IDashboardFunnelAnalyticsProps {
	type: FunnelAnalyticsType;
}
