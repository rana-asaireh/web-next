import {useTranslations} from 'use-intl';
import {formatDate, getStreamableFileUrl, kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {generateAgencyApplicationsListItemData} from '@agency/_lib/utils/agency';
import {APPLICATION_STATUS} from '@agency/_lib/constants/constant';
import {useLocale} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {useTransition} from 'react';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {
	IAgencyCandidateCardReturns,
	IUploadedJobAgentCandidatesItem
} from '@agency/_lib/models/uploaded-job-applications.interface';

export const useAgencyCandidateCard = ({
	applicant
}: {
	applicant: IUploadedJobAgentCandidatesItem;
}): IAgencyCandidateCardReturns => {
	const t = useTranslations('agency');
	const tCore = useTranslations('core');
	const [isLoadingDeleteCandidate, setLoadingDeleteCandidate] = useTransition();
	const locale = useLocale();
	const [isDeleteModalOpened, {open: onOpenDeleteModal, close: onCloseDeleteModal}] = useDisclosure(false);

	const {
		full_name,
		last_name,
		first_name,
		profile_picture,
		sequential_id,
		_id,
		uploaded_by_agency,
		recruiter_response,
		job_post
	} = applicant;
	const candidate_name = full_name || `${first_name || ''} ${last_name || ''}`;
	const profilePictureSrc = getStreamableFileUrl({
		id: profile_picture,
		fileApiConfig: FILE_API_CONFIG,
		isServerSide: true
	});
	const agencyApplicationsListItemData = generateAgencyApplicationsListItemData({
		jssi: sequential_id,
		full_name: full_name || `${first_name || ''} ${last_name || ''}`,
		at: formatDate({dateString: uploaded_by_agency.at || '', locale}),
		from: uploaded_by_agency.from || '',
		current_stage:
			recruiter_response.status == APPLICATION_STATUS.PENDING
				? tCore('pending')
				: recruiter_response.status == APPLICATION_STATUS.ACCEPTED
					? tCore('accepted')
					: tCore('rejected'),
		t
	});
	const handleDelete = async ({candidateId}: {candidateId?: string}) => {
		setLoadingDeleteCandidate(async () => {
			await kbFetch(AGENCY_APIS.DELETE_AGENCY_CANDIDATES({candidateId}), {
				method: 'DELETE'
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [AGENCY_APIS.GET_AGENCY_CANDIDATES({jobId: job_post})]
			});
			showSuccessToast({
				message: t('candidate_deleted_successfully', {
					name: candidate_name
				})
			});
			onCloseDeleteModal();
		});
	};

	return {
		profilePictureSrc,
		agencyApplicationsListItemData,
		isDeleteModalOpened,
		onOpenDeleteModal,
		onCloseDeleteModal,
		id: _id,
		candidate_name,
		handleDelete,
		isLoadingDeleteCandidate
	};
};
