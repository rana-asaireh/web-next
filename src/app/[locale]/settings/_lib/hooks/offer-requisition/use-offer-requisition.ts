import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {kbFetch} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {OFFER_REQUISITION_API_LINKS} from '@settings/_lib/constants/api';
import {IOfferRequisition, IUseOfferRequisition} from '@settings/_lib/models/offer-requisition.interface';

const useOfferRequisition = (): IUseOfferRequisition => {
	const {data: offerRequisitionData, isLoading} = useKbFetch<IOfferRequisition>({
		url: OFFER_REQUISITION_API_LINKS.GET_OFFER_REQUISITION
	});

	const onApprovalFlowItemClick = async ({approversFirst}: {approversFirst: boolean}) => {
		await kbFetch(OFFER_REQUISITION_API_LINKS.UPDATE_OFFER_REQUISITION, {
			method: 'PUT',
			payload: {
				...offerRequisitionData,
				approvers_first: approversFirst
			}
		});

		await revalidateByBaseApiKeys({keysToRevalidate: [OFFER_REQUISITION_API_LINKS.GET_OFFER_REQUISITION]});
	};

	const {approvers_first, in_range_org_structure, above_range_org_structure} = offerRequisitionData || {};

	return {
		isApproverFirst: !!approvers_first,
		isInRangeOrgStructure: !!in_range_org_structure,
		isAboveRangeOrgStructure: !!above_range_org_structure,
		offerRequisitionData,
		isLoading,
		onApprovalFlowItemClick
	};
};

export default useOfferRequisition;
