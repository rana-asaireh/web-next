// Response from /dashboard/funnel-analytics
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

import type {ReactNode} from 'react';
import {IRecruitmentProcessResponse} from '@dashboard/_lib/models/dashboard-funnel-analytics.type';
import {FunnelAnalyticsType} from './common.types';

export type {IRecruitmentProcessResponse};

export interface DashboardFunnelSubCardProps {
	title: string;
	children: ReactNode;
}

export interface DashboardFunnelBarProps {
	item: IFunnelItem;
	index: number;
	isLast: boolean;
}

export interface DashboardFunnelBarsSectionProps {
	funnelData: IFunnelItem[];
	isLoading: boolean;
	noDataLabel: string;
}

export interface DashboardFunnelProcessSectionProps {
	processData: IProcessItem[];
	isLoading: boolean;
	noDataLabel: string;
}

export interface DashboardFunnelMetricsSectionProps {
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
	avg_days: number;
}

export interface IUseDashboardFunnelAnalytics {
	funnelData: IFunnelItem[];
	processData: IProcessItem[];
	isLoading: boolean;
}

export interface IDashboardFunnelAnalyticsProps {
	type: FunnelAnalyticsType;
}
