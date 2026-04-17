import React from 'react';
import {IconEye} from '@tabler/icons-react';
import {Center} from '@mantine/core';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardAnalyticsModalSchema,
	IDashboardAnalyticsModalParams,
	IDashboardAnalyticsModalState,
	IDashboardModalMapped,
	IDashboardModalResponse,
	IModalColumnDef
} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';

import {
	STAGE_ORDER_SUCCESSFUL,
	STAGE_ORDER_UNSUCCESSFUL
} from '@dashboard/_lib/constants/dashboard-analytics-modal.constants';
import {IRawApiData} from '@dashboard/_lib/models/common.types';

import {
	formatDate,
	toRecord,
	toArray,
	getRemainingDays,
	getInductionDate,
	getTranslation
} from './dashboard-schemas-shared-methods';
import {resolveDashboardTitle} from '@dashboard/_lib/utils/dashboard';

const baseColumns: IModalColumnDef[] = [
	{key: 'ref_number', headerKey: 'ref_number'},
	{key: 'candidate_name', headerKey: 'candidate_name'},
	{key: 'candidate_email', headerKey: 'candidate_email'},
	{key: 'personal_email', headerKey: 'personal_email'},
	{key: 'joining_date', headerKey: 'joining_date'},
	{key: 'remaining_days', headerKey: 'remaining_days'},
	{key: 'induction', headerKey: 'induction'},
	{key: 'unit', headerKey: 'unit'},
	{key: 'grade', headerKey: 'grade'},
	{key: 'company_name', headerKey: 'company_name'},
	{key: 'hiring_manager', headerKey: 'hiring_manager'},
	{key: 'years_of_experience', headerKey: 'years_of_experience'},
	{key: 'nationality', headerKey: 'nationality'},
	{key: 'gender', headerKey: 'gender'},
	{key: 'age', headerKey: 'age'},
	{key: 'mobile_number', headerKey: 'mobile_number'},
	{key: 'highest_education', headerKey: 'highest_education'},
	{key: 'creation_date', headerKey: 'creation_date'},
	{key: 'expiration_date', headerKey: 'expiration_date'},
	{key: 'job_number', headerKey: 'job_id'},
	{key: 'job_title', headerKey: 'job_title'},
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
			) : null
	},
	{
		key: 'application_details',
		headerKey: 'application_details',
		fitContent: true,
		render: (row) =>
			row._application_id ? (
				<Center>
					<KbCardActionButton
						icon={IconEye}
						color="primary"
						onClick={() =>
							window.open(
								`/admin/talent-acquisition/application-details/${row._application_id}`,
								'_blank'
							)
						}
					/>
				</Center>
			) : null
	}
];

const unsuccessfulColumns: IModalColumnDef[] = [
	{key: 'rejection_reason', headerKey: 'rejection_reason'},
	{key: 'caused_by', headerKey: 'caused_by'},
	{key: 'rejected_by', headerKey: 'rejected_by', fitContent: true}
];

const successfulColumns: IModalColumnDef[] = [
	{key: 'sign_offer_date', headerKey: 'sign_offer_date'},
	{key: 'interview_date', headerKey: 'interview_date'},
	{key: 'job_code', headerKey: 'job_code'}
];

const mapHit = (hit: IRawApiData, locale: string, t: (key: string) => string): IRawApiData => {
	const src = toRecord(hit._source) ?? hit;
	const id = (hit._id ?? toRecord(src)._id) as string | undefined;

	const jobseeker = toRecord(src.jobseeker);
	const jobPost = toRecord(src.job_post);
	const currentStage = toRecord(toRecord(src.current_stage).stage);
	const interview = toRecord(src.interview);

	const stageOrder = (currentStage.order as number) ?? 0;
	const isUnsuccessful = stageOrder === STAGE_ORDER_UNSUCCESSFUL;
	const isSuccessful = stageOrder === STAGE_ORDER_SUCCESSFUL;

	const joiningDateRaw = (src.joining_date as string) ?? '';
	const joiningDate = formatDate({dateStr: joiningDateRaw});

	const unsuccessfulStages = toArray(src.stages).filter(
		(stage) =>
			toRecord(stage.stage).name === 'Unsuccessful' ||
			toRecord(toRecord(toRecord(stage.stage).translations).EN).name === 'Unsuccessful'
	);
	const lastUnsuccessful = toRecord(unsuccessfulStages[unsuccessfulStages.length - 1]);
	const rejectionComment = toRecord(
		toArray(lastUnsuccessful.comments).find((comment) => (comment as IRawApiData).rejection_reason)
	);
	const rejectionReason =
		(getTranslation(rejectionComment.rejection_reason, locale).name as string) ??
		(toRecord(rejectionComment.rejection_reason).name as string) ??
		(rejectionComment.reason as string) ??
		'';

	const causedBy =
		(rejectionComment.caused_by as string) ?? (toRecord(rejectionComment.by).full_name as string) ?? '';
	const rejectedBy = (toRecord(rejectionComment.by).full_name as string) ?? '';

	const signedOffers = toArray(src.job_offers).filter(
		(offer) => toRecord(toRecord(offer).approved_by_jobseeker).approved === 'accepted'
	);
	const lastSignedOfferDate = toRecord(toRecord(signedOffers[signedOffers.length - 1]).approved_by_jobseeker)
		.action_at as string | undefined;

	const salaryScaleUnits = toArray(toRecord(jobPost.extra_details).salary_scale_units);
	const lastUnit = toRecord(salaryScaleUnits[salaryScaleUnits.length - 1]);
	const gradeTranslations = toRecord(lastUnit.translations);
	const grade = (toRecord(gradeTranslations[locale]).name as string) ?? (lastUnit.name as string) ?? '';

	const hiringManagers = toArray(toRecord(jobPost.basic_details).hiring_managers);
	const lastHiringManager = toRecord(hiringManagers[hiringManagers.length - 1]);
	const hiringManager = toArray(lastHiringManager.admins)
		.map((admin) => (admin as IRawApiData).full_name)
		.join(t('comma') || ', ');

	const lastLevel = toRecord(src.last_level);
	const lastUnitTranslation = toRecord(toRecord(toRecord(lastLevel.last_unit).translation)[locale]);
	const unit = (lastUnitTranslation.name as string) ?? (toRecord(lastLevel.last_unit).name as string) ?? '';

	const dateOfBirth = jobseeker.date_of_birth as string | undefined;
	const jobPostTranslations = getTranslation(jobPost.translations, locale);

	return {
		ref_number: (jobseeker.jssi as string) ?? (src.ref_number as string) ?? '',
		candidate_name: (jobseeker.full_name as string) ?? (src.candidate_name as string) ?? '',
		candidate_email: (jobseeker.email as string) ?? (src.candidate_email as string) ?? '',
		personal_email:
			(toRecord(toRecord(jobseeker.internal_database_fields).additional_info).employee_email as string) ??
			(jobseeker.email as string) ??
			'',
		joining_date: joiningDate,
		remaining_days: getRemainingDays({joiningDateStr: joiningDateRaw}),
		induction: getInductionDate({joiningDateStr: joiningDateRaw}),
		unit,
		grade,
		company_name: (src.company_name as string) ?? '',
		hiring_manager: hiringManager,
		years_of_experience: (jobseeker.years_of_experience as string) ?? '',
		nationality:
			(getTranslation(toRecord(jobseeker.nationality).translations, locale).job_post as string) ??
			(toRecord(jobseeker.nationality).name as string) ??
			'',
		gender:
			(getTranslation(toRecord(jobseeker.gender).translations, locale).job_post as string) ??
			(jobseeker.gender as string) ??
			'',
		age: dateOfBirth ? String(new Date().getFullYear() - new Date(dateOfBirth).getFullYear()) : '',
		mobile_number: (jobseeker.mobile_number as string) ?? '',
		highest_education:
			(getTranslation(toRecord(jobseeker.highest_education).translations, locale).job_post as string) ??
			(toRecord(jobseeker.highest_education).name as string) ??
			'',
		creation_date: formatDate({dateStr: src.created_at as string}),
		expiration_date: formatDate({dateStr: toRecord(jobPost.extra_details).expiry_date as string}),
		joining_date_raw: joiningDateRaw,
		job_number: (toRecord(jobPost).job_post_number as string) ?? (src.job_number as string) ?? '',
		job_title:
			(jobPostTranslations.title as string) ??
			(toRecord(jobPost.basic_details).title as string) ??
			(src.job_title as string) ??
			'',
		current_status:
			(toRecord(toRecord(currentStage.translations)[locale]).name as string) ??
			(currentStage.name as string) ??
			'',
		referred_by: (toRecord(src.uploaded_by).name as string) ?? '',
		referral_relationship:
			(getTranslation(toRecord(jobseeker.referral_relationship).translations, locale).job_seeker as string) ?? '',
		...(isSuccessful && {
			sign_offer_date: formatDate({dateStr: lastSignedOfferDate}),
			interview_date: formatDate({dateStr: toRecord(toRecord(interview).details).time as string}),
			job_code: (toRecord(jobPost).job_code as string) ?? ''
		}),
		...(isUnsuccessful && {
			rejection_reason: rejectionReason,
			caused_by: causedBy,
			rejected_by: rejectedBy
		}),
		_jobseeker_id: (jobseeker._id as string) ?? (src._jobseeker_id as string),
		_application_id: id ?? (src._application_id as string)
	};
};

export const jobApplicationsSchema: IDashboardAnalyticsModalSchema = {
	id: 'job-applications',

	getTitle: (t, params) => {
		const rawTitle = params.title ?? params.stageKey ?? '';

		return resolveDashboardTitle({t, rawTitle});
	},

	search: {
		show: true,
		placeholderKey: 'search_by_email_name_and_id_and_job_title',
		searchKey: 'term'
	},

	sort: true,

	columns: (params: IDashboardAnalyticsModalParams): IModalColumnDef[] => {
		const {stageOrder} = params;
		if (stageOrder === STAGE_ORDER_UNSUCCESSFUL) return [...baseColumns, ...unsuccessfulColumns];
		if (stageOrder === STAGE_ORDER_SUCCESSFUL) return [...baseColumns, ...successfulColumns];

		return baseColumns;
	},

	getEndpoint: () => API_LINKS.MODAL_APPLICATIONS_DETAILS,

	buildQueryParams: (
		params: IDashboardAnalyticsModalParams,
		state: IDashboardAnalyticsModalState
	): Record<string, string | number | boolean> => {
		const qp: Record<string, string | number | boolean> = {page: state.page, order: state.sortOrder};
		if (params.stageKey) qp.stage = params.stageKey;
		if (params.isInternal) qp.internal = true;
		if (state.search) qp.term = state.search;

		return qp;
	},

	mapResponse: (
		raw: IDashboardModalResponse,
		_params: IDashboardAnalyticsModalParams,
		locale: string,
		t: (key: string) => string
	): IDashboardModalMapped => {
		if (raw?.hits?.hits) {
			return {
				rows: raw.hits.hits.map((hit) => mapHit(hit as IRawApiData, locale, t)),
				totalDocs: typeof raw.hits.total === 'object' ? (raw.hits.total?.value ?? 0) : (raw.hits.total ?? 0),
				limit: 10
			};
		}
		if (raw?.docs) {
			return {
				rows: raw.docs.map((doc) => mapHit(doc as IRawApiData, locale, t)),
				totalDocs: raw.totalDocs ?? 0,
				limit: raw.limit ?? 10
			};
		}

		return {rows: [], totalDocs: 0, limit: 10};
	},

	export: {
		getEndpoint: () => API_LINKS.EXPORT_APPLICATIONS_DETAILS
	}
};
