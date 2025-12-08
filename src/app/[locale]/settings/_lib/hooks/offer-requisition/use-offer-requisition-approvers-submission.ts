import {useCallback, useMemo} from 'react';
import {useWatch, FieldValues, Control} from 'react-hook-form';
import {useParams, useSearchParams} from 'next/navigation';
import useOfferRequisition from '@settings/_lib/hooks/offer-requisition/use-offer-requisition';
import {IOfferRequisition} from '@settings/_lib/models/offer-requisition.interface';
import {IUseOfferRequisitionApproversSubmissionReturn} from '@settings/_lib/models/job-vacancy-requisition.interface';
import useOfferRequisitionActions from './use-offer-requisition-actions';

export const useOfferRequisitionApproversSubmission = ({
	control,
	approversDataLength
}: {
	control: Control<FieldValues>;
	approversDataLength?: number;
}): IUseOfferRequisitionApproversSubmissionReturn => {
	const params = useParams();
	const searchParams = useSearchParams();
	const {offerRequisitionData, isApproverFirst} = useOfferRequisition();
	const {onSubmit, isSubmitting} = useOfferRequisitionActions({});

	const inRange = searchParams.get('inRange') === 'true';
	const isOrgStructureType = params.structureType === 'org';
	const approvers = useWatch({control, name: 'approvers'});
	const autoApprove = useWatch({control, name: 'auto_approval'});
	const numberOfDays = Number(useWatch({control, name: 'number_of_days'}) ?? 1);
	const approversCount = useWatch({control, name: 'approversLevelsCounter'});

	const hasAnyEmptyRow = useMemo(() => {
		if (!Array.isArray(approvers)) return false;

		return approvers.some((level) => {
			const value = level?.approver_id;

			if (Array.isArray(value)) return value.length === 0;

			return true; // null / undefined / string = invalid
		});
	}, [approvers]);

	const isUpdateDisabled = (approversCount === 0 && !approversDataLength) || hasAnyEmptyRow;

	const shouldShowApproversListTitle = Array.isArray(approvers) && approvers.length > 0;

	const formatPayload = (data: FieldValues) => {
		const submittedLevels = (data.approvers ?? [])
			.filter((level: {approver_id: string[]}) => Array.isArray(level.approver_id) && level.approver_id.length)
			.map((level: {approver_id: string[]}, index: number) => ({
				order: index,
				approvers: level.approver_id
			}));

		const {in_range_org_structure, above_range_org_structure} = offerRequisitionData || {};

		const base: IOfferRequisition = {
			approvers_first: isApproverFirst,
			in_range_final_approvers: [],
			above_range_final_approvers: [],
			in_range_org_structure: true,
			above_range_org_structure: true
		};

		if (inRange) {
			base.in_range_org_structure = isOrgStructureType;
			base.in_range_final_approvers = submittedLevels;
			base.above_range_org_structure = above_range_org_structure ?? false;
			base.above_range_final_approvers = [];
		} else {
			base.above_range_org_structure = isOrgStructureType;
			base.above_range_final_approvers = submittedLevels;
			base.in_range_org_structure = in_range_org_structure ?? false;
			base.in_range_final_approvers = [];
		}

		return {
			...base,
			auto_approve: !!autoApprove,
			number_of_days: Number(numberOfDays)
		};
	};

	const onSubmitOfferRequisitionApprovers = useCallback(
		async (data: FieldValues) => {
			const payload = formatPayload(data);
			await onSubmit({
				actionType: 'update_approvers',
				formValue: payload,
				shouldRedirect: true
			});
		},
		[offerRequisitionData, isApproverFirst, inRange]
	);

	return {
		isUpdateDisabled,
		shouldShowApproversListTitle,
		isLoading: isSubmitting,
		onSubmitOfferRequisitionApprovers
	};
};
