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
	IDashboardModalResponse,
	IModalColumnDef
} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import {
	STAGE_ORDER_SUCCESSFUL,
	STAGE_ORDER_UNSUCCESSFUL
} from '@dashboard/_lib/constants/dashboard-jobs-analytics.constants';
import {RawApiData} from '@dashboard/_lib/models/dashboard.type';
import {
	ensureSafeObject,
	toArray,
	getRemainingDays,
	getInductionDate,
	getTranslation,
	formatDashboardValue
} from './dashboard-modals-shared-methods';
import {resolveDashboardTitle} from '@dashboard/_lib/utils/dashboard';

const baseColumns: IModalColumnDef[] = [
	{key: 'ref_number', headerKey: 'ref_number'},
	{key: 'candidate_name', headerKey: 'candidate_name'},
	{key: 'candidate_email', headerKey: 'candidate_email'},
	{key: 'personal_email', headerKey: 'personal_email'},
	{key: 'joining_date', headerKey: 'joining_date', isDate: true},
	{key: 'remaining_days', headerKey: 'remaining_days'},
	{key: 'induction', headerKey: 'induction'},
	{key: 'unit', headerKey: 'unit'},
	{key: 'grade', headerKey: 'grade'},
	{key: 'company_name', headerKey: 'company_name'},
	{key: 'direct_manager', headerKey: 'direct_manager'},
	{key: 'years_of_experience', headerKey: 'years_of_experience'},
	{key: 'nationality', headerKey: 'nationality'},
	{key: 'gender', headerKey: 'gender'},
	{key: 'age', headerKey: 'age'},
	{key: 'mobile_number', headerKey: 'mobile_number'},
	{key: 'highest_education', headerKey: 'highest_education'},
	{key: 'creation_date', headerKey: 'creation_date', isDate: true},
	{key: 'expiration_date', headerKey: 'expiration_date', isDate: true},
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
								TALENT_ACQUISITION_ROUTES.CANDIDATE_PROFILE(row._jobseeker_id as string),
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
								TALENT_ACQUISITION_ROUTES.APPLICATION_DETAILS(row._application_id as string),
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
	{key: 'sign_offer_date', headerKey: 'sign_offer_date', isDate: true},
	{key: 'interview_date', headerKey: 'interview_date', isDate: true},
	{key: 'job_code', headerKey: 'job_code'}
];

const mapJobApplicationHit = ({
	hit,
	locale,
	t
}: {
	hit: RawApiData;
	locale: string;
	t: (key: string) => string;
}): RawApiData => {
	const src = ensureSafeObject(hit._source) ?? hit;
	const id = (hit._id ?? ensureSafeObject(src)._id) as string | undefined;
	const jobseeker = ensureSafeObject(src.jobseeker);
	const jobPost = ensureSafeObject(src.job_post);
	const basicDetails = ensureSafeObject(jobPost.basic_details);
	const extraDetails = ensureSafeObject(jobPost.extra_details);
	const currentStage = ensureSafeObject(ensureSafeObject(src.current_stage).stage);
	const currentStageTranslations = getTranslation(currentStage.translations, locale);
	const stageOrder = (currentStage.order as number) ?? 0;
	const isUnsuccessful = stageOrder === STAGE_ORDER_UNSUCCESSFUL;
	const isSuccessful = stageOrder === STAGE_ORDER_SUCCESSFUL;
	const joiningDateRaw = (src.joining_date as string) ?? '';
	const joiningDate = joiningDateRaw;
	const unsuccessfulStages = toArray(src.stages).filter((stage) => {
		const stageRecord = ensureSafeObject(stage.stage);

		return (
			stageRecord.name === 'Unsuccessful' ||
			ensureSafeObject(ensureSafeObject(stageRecord.translations).EN).name === 'Unsuccessful'
		);
	});
	const lastUnsuccessful = ensureSafeObject(unsuccessfulStages.at(-1));
	const rejectionComment = ensureSafeObject(
		toArray(lastUnsuccessful.comments).find((comment) => (comment as RawApiData).rejection_reason)
	);
	const rawRejectionReason = rejectionComment.rejection_reason;
	const rejectionReasonRecord = ensureSafeObject(rawRejectionReason);
	const rejectionReason =
		(getTranslation(rawRejectionReason, locale).name as string) ??
		(rejectionReasonRecord.name as string) ??
		(rejectionComment.reason as string) ??
		'';
	const rejectionBy = ensureSafeObject(rejectionComment.by);
	const causedBy = (rejectionComment.caused_by as string) ?? (rejectionBy.full_name as string) ?? '';
	const rejectedBy = (rejectionBy.full_name as string) ?? '';
	const signedOffers = toArray(src.job_offers).filter(
		(offer) => ensureSafeObject(ensureSafeObject(offer).approved_by_jobseeker).approved === 'accepted'
	);
	const lastSignedOffer = ensureSafeObject(signedOffers.at(-1));
	const lastSignedOfferDate = ensureSafeObject(lastSignedOffer.approved_by_jobseeker).action_at as string | undefined;
	const salaryScaleUnits = toArray(extraDetails.salary_scale_units);
	const lastUnit = ensureSafeObject(salaryScaleUnits.at(-1));
	const grade = (getTranslation(lastUnit.translations, locale).name as string) ?? (lastUnit.name as string) ?? '';
	const hiringManagers = toArray(basicDetails.hiring_managers);
	const lastHiringManager = ensureSafeObject(hiringManagers.at(-1));
	const hiringManager = toArray(lastHiringManager.admins)
		.map((admin) => (admin as RawApiData).full_name)
		.join(t('comma') || ', ');
	const lastLevel = ensureSafeObject(src.last_level);
	const lastLevelUnit = ensureSafeObject(lastLevel.last_unit);
	const lastUnitTranslation = ensureSafeObject(ensureSafeObject(lastLevelUnit.translation)[locale]);
	const unit = (lastUnitTranslation.name as string) ?? (lastLevelUnit.name as string) ?? '';
	const dateOfBirth = jobseeker.date_of_birth as string | undefined;
	const jobPostTranslations = getTranslation(jobPost.translations, locale);
	const internalDbFields = ensureSafeObject(ensureSafeObject(jobseeker.internal_database_fields).additional_info);
	const nationality = ensureSafeObject(jobseeker.nationality);
	const gender = ensureSafeObject(jobseeker.gender);
	const highestEducation = ensureSafeObject(jobseeker.highest_education);
	const referralRelationship = ensureSafeObject(jobseeker.referral_relationship);

	return {
		ref_number: (jobseeker.jssi as string) ?? (src.ref_number as string) ?? '',
		candidate_name: (jobseeker.full_name as string) ?? (src.candidate_name as string) ?? '',
		candidate_email: (jobseeker.email as string) ?? (src.candidate_email as string) ?? '',
		personal_email: (internalDbFields.employee_email as string) ?? (jobseeker.email as string) ?? '',
		joining_date: joiningDate,
		remaining_days: getRemainingDays({joiningDateStr: joiningDateRaw}),
		induction: getInductionDate({joiningDateStr: joiningDateRaw, locale}),
		unit,
		grade,
		company_name: (src.company_name as string) ?? '',
		direct_manager: hiringManager,
		years_of_experience: formatDashboardValue(jobseeker.years_of_experience as string),
		nationality:
			(getTranslation(nationality.translations, locale).job_post as string) ?? (nationality.name as string) ?? '',
		gender: (getTranslation(gender.translations, locale).job_post as string) ?? (jobseeker.gender as string) ?? '',
		age: dateOfBirth ? formatDashboardValue(new Date().getFullYear() - new Date(dateOfBirth).getFullYear()) : '-',
		mobile_number: (jobseeker.mobile_number as string) ?? '',
		highest_education:
			(getTranslation(highestEducation.translations, locale).job_post as string) ??
			(highestEducation.name as string) ??
			'',
		creation_date: src.created_at as string,
		expiration_date: extraDetails.expiry_date as string,
		joining_date_raw: joiningDateRaw,
		job_number: (jobPost.job_post_number as string) ?? (src.job_number as string) ?? '',
		job_title:
			(jobPostTranslations.title as string) ?? (basicDetails.title as string) ?? (src.job_title as string) ?? '',
		current_status: (currentStageTranslations.name as string) ?? (currentStage.name as string) ?? '',
		referred_by: (ensureSafeObject(src.uploaded_by).name as string) ?? '',
		referral_relationship: (getTranslation(referralRelationship.translations, locale).job_seeker as string) ?? '',
		...(isSuccessful && {
			sign_offer_date: lastSignedOfferDate,
			interview_date: ensureSafeObject(ensureSafeObject(src.interview).details).time as string,
			job_code: (jobPost.job_code as string) ?? ''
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
		if (params.hiring_status_stage_template) qp.hiring_status_stage_template = params.hiring_status_stage_template;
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
		const {hits, docs, totalDocs, limit} = raw ?? {};
		const {hits: innerHits, total} = hits ?? {};
		if (innerHits) {
			return {
				rows: innerHits.map((hit) => mapJobApplicationHit({hit: hit as RawApiData, locale, t})),
				totalDocs: typeof total === 'object' ? (total?.value ?? 0) : (total ?? 0),
				limit: 10
			};
		}
		if (docs) {
			return {
				rows: docs.map((doc) => mapJobApplicationHit({hit: doc as RawApiData, locale, t})),
				totalDocs: totalDocs ?? 0,
				limit: limit ?? 10
			};
		}

		return {rows: [], totalDocs: 0, limit: 10};
	},

	export: {
		getEndpoint: () => API_LINKS.EXPORT_APPLICATIONS_DETAILS
	}
};
