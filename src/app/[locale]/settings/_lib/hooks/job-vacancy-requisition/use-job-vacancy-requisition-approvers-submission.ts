import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useCallback, useMemo, useState} from 'react';
import {useWatch, FieldValues, Control} from 'react-hook-form';
import {JOB_VACANCY_REQUISITION_API_LINKS} from '@settings/_lib/constants/api';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {useParams, useRouter} from 'next/navigation';
import {JOB_VACANCY_REQUISITION_ROUTES} from '@settings/_lib/constants/routes.constants';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {IUseJobVacancyRequisitionApproversSubmissionReturn} from '@settings/_lib/models/job-vacancy-requisition.interface';

/**
 * useJobVacancyRequisitionApproversSubmission
 * Handles:
 * - Watching counter and approvers list
 * - Deriving UI state (hide/show list, disable button)
 * - Submitting final form data
 * - Prefilling default values from API (final_approvers)
 */
export const useJobVacancyRequisitionApproversSubmission = ({
	control,
	t
}: {
	control: Control<FieldValues>;
	t: ITranslateFunction;
}): IUseJobVacancyRequisitionApproversSubmissionReturn => {
	const params = useParams();
	const router = useRouter();
	const [isLoading, setLoading] = useState(false);

	// Watch both approvers counter and approvers field array
	const approversCount = useWatch({control, name: 'approversLevelsCounter'});
	const approvers = useWatch({control, name: 'approvers'});
	const isOrgStructureType = params.structureType === 'org';

	// Determine if any approver field is empty
	const hasEmptyApprovers = useMemo(
		() =>
			Array.isArray(approvers) &&
			approvers.some(
				(approver) =>
					!approver?.approver_id || !approver.approver_id.length
			),
		[approvers]
	);

	// Hide approvers list title & approvers list if counter = 0
	const shouldShowApproversListTitle = approversCount > 0;

	// Disable Update button if counter 0 or any field empty
	const isUpdateDisabled =
		!approversCount || approversCount === 0 || hasEmptyApprovers;

	const formatApproversSubmissionPayload = ({data}: {data: FieldValues}) => {
		const approversArray = Array.isArray(data.approvers)
			? data.approvers
			: [];

		// Map valid approvers only
		let formattedLevels = approversArray
			.filter(
				(level: {approver_id: string[]}) =>
					Array.isArray(level.approver_id) &&
					!!level.approver_id.length
			)
			.map((level: {approver_id: string[]}, index: number) => ({
				approvers: level.approver_id,
				order: index
			}));

		// If no valid approvers → assign empty array
		if (!formattedLevels.length) {
			formattedLevels = [];
		}

		return {
			approversLevelsCounter: data.approversLevelsCounter,
			levels: formattedLevels,
			org_structure: isOrgStructureType,
			final_approvers: formattedLevels
		};
	};

	const onSubmitJobRequestionApprovers = useCallback(
		async (data: FieldValues) => {
			const payload = formatApproversSubmissionPayload({data});
			setLoading(true);

			try {
				await kbFetch(
					JOB_VACANCY_REQUISITION_API_LINKS.JOB_VACANCY_REQUISITION_UPDATE,
					{
						method: 'PUT',
						payload
					}
				);
				showSuccessToast({
					message: t(
						'job_vacancy_requisition_approvers_update_message'
					)
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [
						JOB_VACANCY_REQUISITION_API_LINKS.JOB_VACANCY_REQUISITION_CREATE
					]
				});
				router.push(
					JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION
				);
			} finally {
				setLoading(false);
			}
		},
		[t]
	);

	return {
		shouldShowApproversListTitle,
		isUpdateDisabled,
		isLoading,
		onSubmitJobRequestionApprovers
	};
};
