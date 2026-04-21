import React from 'react';
import {IconDownload} from '@tabler/icons-react';
import {Center} from '@mantine/core';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardAnalyticsModalSchema,
	IDashboardAnalyticsModalParams,
	IDashboardAnalyticsModalState,
	IDashboardModalMapped,
	IDashboardModalResponse,
	IModalColumnDef,
	IModalInlineFilter
} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import {IRawApiData} from '@dashboard/_lib/models/common.types';

import {formatDate, toRecord, getTranslation} from './dashboard-schemas-shared-methods';

const commonColumns: IModalColumnDef[] = [
	{key: 'job_number', headerKey: 'job_id'},
	{key: 'job_title', headerKey: 'job_title'},
	{key: 'country', headerKey: 'country'},
	{key: 'city', headerKey: 'city'},
	{key: 'org_structure', headerKey: 'org_structure'},
	{key: 'candidate_name', headerKey: 'candidate_name'},
	{key: 'candidate_nationality', headerKey: 'candidate_nationality'},
	{key: 'ref_number', headerKey: 'ref_number'},
	{key: 'candidate_email', headerKey: 'candidate_email'},
	{
		key: 'shared_offer',
		headerKey: 'shared_offer',
		fitContent: true,
		render: (row, locale) =>
			row.offer_file ? (
				<Center>
					<KbCardActionButton
						icon={IconDownload}
						color="#000"
						onClick={() =>
							window.open(`/${locale.toLowerCase()}/files/view?fileKey=${row.offer_file}`, '_blank')
						}
					/>
				</Center>
			) : (
				'—'
			)
	}
];

const rejectedColumns: IModalColumnDef[] = [
	{key: 'rejected_by', headerKey: 'rejected_by', fitContent: true},
	{key: 'user_type', headerKey: 'user_type'},
	{key: 'rejection_date', headerKey: 'rejection_date'},
	{key: 'rejection_reason', headerKey: 'rejection_reason'}
];

const acceptedColumns: IModalColumnDef[] = [
	{key: 'accepted_by', headerKey: 'accepted_by', fitContent: true},
	{key: 'user_type', headerKey: 'user_type'},
	{key: 'acceptance_date', headerKey: 'acceptance_date'},
	{key: 'acceptance_reason', headerKey: 'acceptance_reason'},
	{key: 'total_salary', headerKey: 'total_salary'},
	{key: 'joining_date', headerKey: 'joining_date'},
	{key: 'job_post_units', headerKey: 'job_post_units'}
];

const rejectedFilters: IModalInlineFilter[] = [
	{key: 'rejection_date_from', type: 'date', labelKey: 'rejection_date_from'},
	{key: 'rejection_date_to', type: 'date', labelKey: 'rejection_date_to'},
	{
		key: 'user_type',
		type: 'dropdown',
		labelKey: 'user_type',
		config: {
			options: [
				{id: 'admin', value: 'admin', label: 'Admin'},
				{id: 'candidate', value: 'candidate', label: 'Candidate'}
			]
		}
	},
	{key: 'active', type: 'switch', labelKey: 'active_offers'}
];

const acceptedFilters: IModalInlineFilter[] = [
	{key: 'acceptance_date_from', type: 'date', labelKey: 'acceptance_date_from'},
	{key: 'acceptance_date_to', type: 'date', labelKey: 'acceptance_date_to'},
	{
		key: 'user_type',
		type: 'dropdown',
		labelKey: 'user_type',
		config: {
			options: [
				{id: 'admin', value: 'admin', label: 'Admin'},
				{id: 'candidate', value: 'candidate', label: 'Candidate'}
			]
		}
	},
	{key: 'active', type: 'switch', labelKey: 'active_offers'}
];

const mapDoc = (doc: IRawApiData, locale: string, isRejected: boolean, t: (key: string) => string): IRawApiData => {
	const {
		approved_by_approvers,
		joining_date,
		job_number,
		translations,
		country,
		city,
		job_title,
		org_structure,
		reference_number,
		candidate_name,
		candidate_nationality,
		candidate_email,
		approvers,
		approved_by_jobseeker,
		offer_file,
		approvers_first,
		salary_to_be_offered,
		job_units
	} = doc;

	const approversRecord = toRecord(approvers);
	const approvedByJobseekerRecord = toRecord(approved_by_jobseeker);
	const {action_at: approversActionAt, reason: approversReason, action_by: approversActionBy} = approversRecord;
	const {
		action_at: jobseekerActionAt,
		reason: jobseekerReason,
		joining_date: jobseekerJoiningDate
	} = approvedByJobseekerRecord;
	const isRejectedByApprovers = !approved_by_approvers;
	const approverFullName = (toRecord(approversActionBy).full_name as string) ?? '';
	const candidateAdminType = isRejected
		? isRejectedByApprovers
			? 'admin'
			: 'candidate'
		: approvers_first
			? 'candidate'
			: 'admin';

	const rejectionOrAcceptanceDate = isRejected
		? isRejectedByApprovers
			? approversActionAt
			: jobseekerActionAt
		: approvers_first
			? jobseekerActionAt
			: approversActionAt;

	const rejOrAccReason = isRejected
		? isRejectedByApprovers
			? approversReason
			: jobseekerReason
		: approvers_first
			? jobseekerReason
			: approversReason;

	const byName = isRejected
		? isRejectedByApprovers
			? approverFullName
			: (candidate_name as string)
		: approvers_first
			? (candidate_name as string)
			: approverFullName;

	const joiningDate = joining_date ?? jobseekerJoiningDate;
	const orgStructureRecord = toRecord(org_structure);
	const countryRecord = toRecord(country);
	const candidateNationalityRecord = toRecord(candidate_nationality);

	const cityStr = Array.isArray(city)
		? (city as IRawApiData[])
				.map(
					(cityItem) =>
						(getTranslation(toRecord(cityItem).translations, locale).job_post as string) ??
						(toRecord(cityItem).name as string) ??
						(cityItem as unknown as string)
				)
				.join(t('comma') || ', ')
		: ((city as string) ?? '');

	return {
		job_number: (job_number as string) ?? '',
		job_title: (getTranslation(translations, locale).title as string) ?? (job_title as string) ?? '',
		country:
			(getTranslation(countryRecord.translations, locale).job_post as string) ??
			(countryRecord.name as string) ??
			'',
		city: cityStr,
		org_structure:
			(getTranslation(orgStructureRecord.translations, locale).name as string) ??
			(orgStructureRecord.name as string) ??
			(org_structure as string) ??
			'',
		ref_number: (reference_number as string) ?? '',
		candidate_name: (candidate_name as string) ?? '',
		candidate_nationality:
			(candidateNationalityRecord.job_post as string) ?? (candidate_nationality as string) ?? '',
		candidate_email: (candidate_email as string) ?? '',
		shared_offer: offer_file ? '📄' : '—',
		offer_file: offer_file as string,
		user_type: candidateAdminType,
		[isRejected ? 'rejected_by' : 'accepted_by']: byName,
		[isRejected ? 'rejection_date' : 'acceptance_date']: formatDate({dateStr: rejectionOrAcceptanceDate as string}),
		[isRejected ? 'rejection_reason' : 'acceptance_reason']: (rejOrAccReason as string) ?? '',
		total_salary: salary_to_be_offered != null ? String(salary_to_be_offered) : '—',
		joining_date: formatDate({dateStr: joiningDate as string}),
		job_post_units: (job_units as string) ?? ''
	};
};

export const offersSchema: IDashboardAnalyticsModalSchema = {
	id: 'offers',

	getTitle: (translationFn, params) =>
		params.isRejectedOffer !== false ? translationFn('rejected_offers') : translationFn('accepted_offers'),

	search: {
		show: true,
		type: 'dropdown',
		placeholderKey: 'search_by_job_title_v2',
		searchKey: 'job_title',
		api: (params) => `/job-post/job-title?offer_status=${params.isRejectedOffer !== false ? 0 : 1}`
	},

	filterFields: (params: IDashboardAnalyticsModalParams): IModalInlineFilter[] =>
		params.isRejectedOffer !== false ? rejectedFilters : acceptedFilters,

	columns: (params: IDashboardAnalyticsModalParams): IModalColumnDef[] =>
		params.isRejectedOffer !== false
			? [...commonColumns, ...rejectedColumns]
			: [...commonColumns, ...acceptedColumns],

	getEndpoint: () => API_LINKS.OFFERS,

	buildQueryParams: (
		params: IDashboardAnalyticsModalParams,
		state: IDashboardAnalyticsModalState
	): Record<string, string | number | boolean> => {
		const isRejected = params.isRejectedOffer !== false;
		const qp: Record<string, string | number | boolean> = {
			page: state.page,
			offer_status: isRejected ? 0 : 1
		};
		const dateFromKey = isRejected ? 'rejection_date_from' : 'acceptance_date_from';
		const dateToKey = isRejected ? 'rejection_date_to' : 'acceptance_date_to';
		if (state.filterValues[dateFromKey]) qp[dateFromKey] = state.filterValues[dateFromKey] as string;
		if (state.filterValues[dateToKey]) qp[dateToKey] = state.filterValues[dateToKey] as string;
		if (state.filterValues.user_type) qp.user_type = state.filterValues.user_type as string;
		if (state.filterValues.active === true) qp.active = true;
		if (state.search) qp.job_title = state.search;

		return qp;
	},

	mapResponse: (
		raw: IDashboardModalResponse,
		params: IDashboardAnalyticsModalParams,
		locale: string,
		t: (key: string) => string
	): IDashboardModalMapped => {
		const isRejected = params.isRejectedOffer !== false;
		const docs = (raw?.docs ?? []) as IRawApiData[];

		return {
			rows: docs.map((doc) => mapDoc(doc, locale, isRejected, t)),
			totalDocs: raw?.totalDocs ?? 0,
			limit: raw?.limit ?? 10
		};
	},

	export: {
		getEndpoint: () => API_LINKS.EXPORT_OFFERS
	}
};
