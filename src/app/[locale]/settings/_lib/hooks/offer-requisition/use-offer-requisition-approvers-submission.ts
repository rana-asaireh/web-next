import {useCallback, useMemo, useState} from 'react';
import {useWatch, FieldValues, Control} from 'react-hook-form';
import {useParams, useRouter, useSearchParams} from 'next/navigation';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {OFFER_REQUISITION_API_LINKS} from '@settings/_lib/constants/api';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {ITranslateFunction} from '@bloovo/web-core/models';
import useOfferRequisition from '@settings/_lib/hooks/offer-requisition/use-offer-requisition';
import {IOfferRequisition} from '@settings/_lib/models/offer-requisition.interface';
import {IUseOfferRequisitionApproversSubmissionReturn} from '@settings/_lib/models/job-vacancy-requisition.interface';

export const useOfferRequisitionApproversSubmission = ({
	control,
	approversDataLength,
	t
}: {
	control: Control<FieldValues>;
	approversDataLength?: number;
	t: ITranslateFunction;
}): IUseOfferRequisitionApproversSubmissionReturn => {
	const router = useRouter();
	const params = useParams();
	const searchParams = useSearchParams();
	const [isLoading, setLoading] = useState(false);
	const {offerRequisitionData, isApproverFirst} = useOfferRequisition();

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
			setLoading(true);
			const payload = formatPayload(data);

			try {
				await kbFetch(OFFER_REQUISITION_API_LINKS.UPDATE_OFFER_REQUISITION, {
					method: 'PUT',
					payload
				});

				showSuccessToast({
					message: t('offer_requisition_success')
				});

				await revalidateByBaseApiKeys({
					keysToRevalidate: [OFFER_REQUISITION_API_LINKS.GET_OFFER_REQUISITION]
				});

				router.push(
					getRouteWithLocale({
						route: OFFER_SETTINGS_ROUTES.OFFER_REQUISITION
					})
				);
			} finally {
				setLoading(false);
			}
		},
		[offerRequisitionData, isApproverFirst, inRange]
	);

	return {
		isUpdateDisabled,
		shouldShowApproversListTitle,
		isLoading,
		onSubmitOfferRequisitionApprovers
	};
};
