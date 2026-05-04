import React from 'react';
import {IconEye} from '@tabler/icons-react';
import {Center} from '@mantine/core';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {TALENT_ACQUISITION_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {
	IDashboardAnalyticsModalSchema,
	IDashboardAnalyticsModalParams,
	IDashboardAnalyticsModalState,
	IDashboardModalMapped,
	IDashboardModalResponse
} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import {RawApiData} from '@dashboard/_lib/models/dashboard.type';

import {ensureSafeObject, getTranslation, formatDashboardValue} from './dashboard-modals-shared-methods';
import {resolveDashboardTitle} from '@dashboard/_lib/utils/dashboard';

export const lastStageStatusSchema: IDashboardAnalyticsModalSchema = {
	id: 'last-stage-status',

	getTitle: (t, params) => {
		const rawTitle = params.title ?? params.lastStageKey ?? '';

		return resolveDashboardTitle({t, rawTitle});
	},

	search: {
		show: true,
		placeholderKey: 'search',
		searchKey: 'term'
	},

	columns: [
		{key: 'job_number', headerKey: 'job_id'},
		{key: 'job_title', headerKey: 'job_title'},
		{key: 'job_total_candidates', headerKey: 'total_candidates_in_stage'},
		{
			key: 'job_details',
			headerKey: 'job_details',
			fitContent: true,
			render: (row) =>
				row._id ? (
					<Center>
						<KbCardActionButton
							icon={IconEye}
							color="primary"
							onClick={() =>
								window.open(TALENT_ACQUISITION_ROUTES.APPLICATION(row._id as string), '_blank')
							}
						/>
					</Center>
				) : (
					'—'
				)
		}
	],

	getEndpoint: () => API_LINKS.MODAL_LAST_STAGE_JOBS,

	buildQueryParams: (
		params: IDashboardAnalyticsModalParams,
		state: IDashboardAnalyticsModalState
	): Record<string, string | number | boolean> => {
		const qp: Record<string, string | number | boolean> = {page: state.page, order: 'desc'};
		if (params.lastStageKey) qp.last_stage = params.lastStageKey;
		if (params.last_stage_status_template) qp.last_stage_status_template = params.last_stage_status_template;
		if (state.search) qp.term = state.search;

		return qp;
	},

	mapResponse: (
		raw: IDashboardModalResponse,
		_params: IDashboardAnalyticsModalParams,
		locale: string,
		_t: (key: string) => string
	): IDashboardModalMapped => {
		const docs = (raw?.docs ?? []) as RawApiData[];

		return {
			rows: docs.map((doc) => {
				const translations = getTranslation(doc.translations, locale);

				return {
					job_number: ((doc.job_post_number ?? doc.job_number) as string) ?? '',
					job_title:
						(translations.title as string) ??
						(ensureSafeObject(doc.basic_details).title as string) ??
						(doc.job_title as string) ??
						'',
					job_total_candidates: formatDashboardValue(
						(doc.jobseeker_count ?? doc.job_total_candidates) as number
					),
					_id: doc._id
				};
			}),
			totalDocs: raw?.totalDocs ?? 0,
			limit: raw?.limit ?? 10
		};
	},

	export: {
		getEndpoint: () => API_LINKS.EXPORT_LAST_STAGE_JOBS
	}
};
