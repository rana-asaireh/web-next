import {IconEye} from '@tabler/icons-react';
import {Center} from '@mantine/core';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardAnalyticsModalSchema,
	IDashboardAnalyticsModalParams,
	IDashboardAnalyticsModalState,
	IDashboardModalMapped,
	IDashboardModalResponse
} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import {IRawApiData} from '@dashboard/_lib/models/common.types';
import {formatDate, toRecord, getTranslation} from './dashboard-schemas-shared-methods';

const mapReferredCandidateHit = ({hit, locale}: {hit: IRawApiData; locale: string}): IRawApiData => {
	const src = toRecord(hit._source) ?? hit;
	const id = (hit._id ?? toRecord(src)._id) as string | undefined;
	const jobseeker = toRecord(src.jobseeker);
	const jobPost = toRecord(src.job_post);
	const currentStage = toRecord(toRecord(src.current_stage).stage);

	const jobPostTranslations = getTranslation(jobPost.translations, locale);
	const currentStageTranslations = getTranslation(currentStage.translations, locale);
	const referralRelationship = toRecord(jobseeker.referral_relationship);
	const uploadedBy = toRecord(src.uploaded_by);

	return {
		ref_number: ((jobseeker.jssi ?? src.ref_number) as string) ?? '',
		candidate_name: ((jobseeker.full_name ?? src.candidate_name) as string) ?? '',
		referred_by: ((uploadedBy.name ?? src.referred_by) as string) ?? '',
		referral_relationship:
			(getTranslation(referralRelationship.translations, locale).job_seeker as string) ??
			(referralRelationship.name as string) ??
			(src.referral_relationship as string) ??
			'',
		creation_date: formatDate({dateStr: (src.created_at ?? src.creation_date) as string}),
		job_title:
			(jobPostTranslations.title as string) ??
			(toRecord(jobPost.basic_details).title as string) ??
			(src.job_title as string) ??
			'',
		current_status:
			(currentStageTranslations.name as string) ??
			(currentStage.name as string) ??
			(src.current_status as string) ??
			'',
		_jobseeker_id: (jobseeker._id ?? src._jobseeker_id) as string,
		_id: id
	};
};

export const referredCandidatesSchema: IDashboardAnalyticsModalSchema = {
	id: 'referred-candidates',
	getTitle: (translationFn) => translationFn('referred_candidates'),
	search: {
		show: true,
		placeholderKey: 'search_by_candidate_name',
		searchKey: 'term'
	},
	columns: [
		{key: 'ref_number', headerKey: 'ref_number'},
		{key: 'candidate_name', headerKey: 'candidate_name_v2'},
		{key: 'referred_by', headerKey: 'referred_by'},
		{key: 'referral_relationship', headerKey: 'referral_relationship'},
		{key: 'creation_date', headerKey: 'applied_date'},
		{key: 'job_title', headerKey: 'job_title'},
		{key: 'current_status', headerKey: 'current_status'},
		{
			key: 'candidate_profile',
			headerKey: 'candidate_profile',
			fitContent: true,
			render: (row) =>
				row._jobseeker_id ? (
					<Center>
						<KbCardActionButton
							icon={IconEye}
							color="primary"
							onClick={() =>
								window.open(
									`/admin/talent-acquisition/candidate-search/profile/${row._jobseeker_id}`,
									'_blank'
								)
							}
						/>
					</Center>
				) : (
					'—'
				)
		}
	],
	getEndpoint: () => API_LINKS.MODAL_REFERRED_CANDIDATES,
	buildQueryParams: (
		_params: IDashboardAnalyticsModalParams,
		state: IDashboardAnalyticsModalState
	): Record<string, string | number | boolean> => {
		const qp: Record<string, string | number | boolean> = {page: state.page};
		if (state.search) qp.term = state.search;

		return qp;
	},
	mapResponse: (
		raw: IDashboardModalResponse,
		_params: IDashboardAnalyticsModalParams,
		locale: string
	): IDashboardModalMapped => {
		if (raw?.hits?.hits) {
			return {
				rows: raw.hits.hits.map((hit) => mapReferredCandidateHit({hit: hit as IRawApiData, locale})),
				totalDocs: typeof raw.hits.total === 'object' ? (raw.hits.total?.value ?? 0) : (raw.hits.total ?? 0),
				limit: 10
			};
		}
		if (raw?.docs) {
			return {
				rows: (raw.docs as IRawApiData[]).map((doc) => mapReferredCandidateHit({hit: doc, locale})),
				totalDocs: raw.totalDocs ?? 0,
				limit: raw.limit ?? 10
			};
		}

		return {rows: [], totalDocs: 0, limit: 10};
	},
	export: {
		getEndpoint: () => API_LINKS.EXPORT_REFERRED_CANDIDATES
	}
};
