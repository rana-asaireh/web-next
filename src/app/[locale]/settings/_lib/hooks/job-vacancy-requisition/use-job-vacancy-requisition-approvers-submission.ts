import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useCallback, useMemo, useState} from 'react';
import {useWatch, FieldValues, Control} from 'react-hook-form';
import {JOB_VACANCY_REQUISITION_API_LINKS} from '@settings/_lib/constants/api';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {useParams, useRouter} from 'next/navigation';
import {JOB_VACANCY_REQUISITION_ROUTES} from '@settings/_lib/constants/routes.constants';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {IUseJobVacancyRequisitionApproversSubmissionReturn} from '@settings/_lib/models/job-vacancy-requisition.interface';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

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
	approversDataLength,
	t
}: {
	control: Control<FieldValues>;
	approversDataLength: number;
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
	const hasAnyEmptyRow = useMemo(() => {
		if (!Array.isArray(approvers)) return false;

		return approvers.some((level) => {
			const value = level?.approver_id;

			// If approver_id is an array → must have values
			if (Array.isArray(value)) {
				return value.length === 0;
			}

			// Anything else (string, null, undefined) is EMPTY
			return true;
		});
	}, [approvers]);

	// Hide approvers list title & approvers list if counter = 0
	const shouldShowApproversListTitle = approversCount > 0;

	// Disable Update button if counter 0 or any field empty
	const isUpdateDisabled =
		(approversCount === 0 && !approversDataLength) || hasAnyEmptyRow;

	const formatApproversSubmissionPayload = ({data}: {data: FieldValues}) => {
		const formattedLevels = (data.approvers ?? [])
			.filter(
				(level: {approver_id: string[]}) =>
					Array.isArray(level.approver_id) && level.approver_id.length
			)
			.map((level: {approver_id: string[]}, index: number) => ({
				approvers: level.approver_id,
				order: index
			}));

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
					getRouteWithLocale({
						route: JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION
					})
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
		approvers,
		onSubmitJobRequestionApprovers
	};
};
