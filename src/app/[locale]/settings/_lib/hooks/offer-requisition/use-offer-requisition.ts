import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {OFFERS_SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {IOfferRequisition, IUseOfferRequisition} from '@settings/_lib/models/offer-requisition.interface';
import {useSearchParams} from 'next/navigation';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getRequisitionApproversCounterSchema} from '@settings/_lib/utils/job-vacancy-requisition-schema';
import {FieldValues} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {OfferRequisitionApprovers} from '@settings/_lib/models/offer-requisition.type';
import useOfferRequisitionActions from './use-offer-requisition-actions';

const useOfferRequisition = (): IUseOfferRequisition => {
	const t = useTranslations('offer_requisition');
	const searchParams = useSearchParams();
	const inRange = searchParams.get('inRange') === 'true';
	const {onSubmit} = useOfferRequisitionActions({});

	const {data: offerRequisitionData, isLoading} = useKbFetch<IOfferRequisition>({
		url: OFFERS_SETTINGS_API_LINKS.GET_OFFER_REQUISITION
	});

	const {
		in_range_final_approvers,
		above_range_final_approvers,
		auto_approve,
		number_of_days,
		approvers_first,
		in_range_org_structure,
		above_range_org_structure
	} = offerRequisitionData || {};

	const selectedApprovers = inRange ? (in_range_final_approvers ?? []) : (above_range_final_approvers ?? []);

	const approvers = selectedApprovers.map((level) => ({
		approver_id: level.approvers.map((approver) => approver._id)
	}));

	const approversData = {
		approversLevelsCounter: approvers.length,
		approvers,
		auto_approval: !!auto_approve,
		number_of_days
	};

	const methods = useZodForm({
		inputSchema: [getRequisitionApproversCounterSchema({t})],
		defaultValues: approversData as FieldValues
	});

	const onApprovalFlowItemClick = async ({approversFirst}: {approversFirst: boolean}) => {
		await onSubmit({
			actionType: 'update_priority',
			formValue: {
				...offerRequisitionData,
				approvers_first: approversFirst
			},
			withSuccessToast: false
		});
	};

	/* 
	   Card selection/highlight logic
	 */
	const getCardHighlightState = ({
		item: {requisitionType},
		type
	}: {
		item: {requisitionType: string};
		type: OfferRequisitionApprovers;
	}) => {
		const highlightOrg = type === 'in_range' ? !!in_range_org_structure : !!above_range_org_structure;
		const highlightFixed = !highlightOrg;

		const shouldHighlightBorder =
			(requisitionType === 'org' && highlightOrg) || (requisitionType === 'fixed' && highlightFixed);

		return {highlightOrg, highlightFixed, shouldHighlightBorder};
	};

	return {
		methods,
		isApproverFirst: !!approvers_first,
		isInRangeOrgStructure: !!in_range_org_structure,
		isAboveRangeOrgStructure: !!above_range_org_structure,
		approversData,
		inRange,
		offerRequisitionData,
		isLoading,
		onApprovalFlowItemClick,
		getCardHighlightState
	};
};

export default useOfferRequisition;
