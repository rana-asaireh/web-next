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
import {ensureSafeObject, getTranslation} from './dashboard-modals-shared-methods';

const mapReferredCandidateHit = ({hit, locale}: {hit: RawApiData; locale: string}): RawApiData => {
	const src = ensureSafeObject(hit._source) ?? hit;
	const id = (hit._id ?? ensureSafeObject(src)._id) as string | undefined;
	const jobseeker = ensureSafeObject(src.jobseeker);
	const jobPost = ensureSafeObject(src.job_post);
	const currentStage = ensureSafeObject(ensureSafeObject(src.current_stage).stage);

	const jobPostTranslations = getTranslation(jobPost.translations, locale);
	const currentStageTranslations = getTranslation(currentStage.translations, locale);
	const referralRelationship = ensureSafeObject(jobseeker.referral_relationship);
	const uploadedBy = ensureSafeObject(src.uploaded_by);

	return {
		ref_number: ((jobseeker.jssi ?? src.ref_number) as string) ?? '',
		candidate_name: ((jobseeker.full_name ?? src.candidate_name) as string) ?? '',
		referred_by: ((uploadedBy.name ?? src.referred_by) as string) ?? '',
		referral_relationship:
			(getTranslation(referralRelationship.translations, locale).job_seeker as string) ??
			(referralRelationship.name as string) ??
			(src.referral_relationship as string) ??
			'',
		creation_date: (src.created_at ?? src.creation_date) as string,
		job_title:
			(jobPostTranslations.title as string) ??
			(ensureSafeObject(jobPost.basic_details).title as string) ??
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
		{key: 'creation_date', headerKey: 'applied_date', isDate: true},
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
									TALENT_ACQUISITION_ROUTES.CANDIDATE_PROFILE(row._jobseeker_id as string),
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
		const {hits, docs, totalDocs, limit} = raw ?? {};
		const {hits: innerHits, total} = hits ?? {};
		if (innerHits) {
			return {
				rows: innerHits.map((hit) => mapReferredCandidateHit({hit: hit as RawApiData, locale})),
				totalDocs: typeof total === 'object' ? (total?.value ?? 0) : (total ?? 0),
				limit: 10
			};
		}
		if (docs) {
			return {
				rows: (docs as RawApiData[]).map((doc) => mapReferredCandidateHit({hit: doc, locale})),
				totalDocs: totalDocs ?? 0,
				limit: limit ?? 10
			};
		}

		return {rows: [], totalDocs: 0, limit: 10};
	},
	export: {
		getEndpoint: () => API_LINKS.EXPORT_REFERRED_CANDIDATES
	}
};
