import {SimpleGrid} from '@mantine/core';
import {ReactNode} from 'react';
import {APPROVAL_FLOW_OPTIONS} from '@settings/_lib/constants/offer-settings.constant';
import RequisitionApprovalFlowItem from './offer-requisition-approval-flow-item';
import useOfferRequisition from '@settings/_lib/hooks/offer-requisition/use-offer-requisition';

const RequisitionApprovalFlowList = (): ReactNode => {
	const {isApproverFirst, onApprovalFlowItemClick} = useOfferRequisition();

	return (
		<SimpleGrid cols={{xs: 2, md: 3}}>
			{APPROVAL_FLOW_OPTIONS.map((item) => {
				const approversFirst = item.approvers_first;

				return (
					<RequisitionApprovalFlowItem
						key={item.title}
						item={{...item, isApproverFirst: isApproverFirst === approversFirst}}
						onClick={() => onApprovalFlowItemClick({approversFirst})}
					/>
				);
			})}
		</SimpleGrid>
	);
};

export default RequisitionApprovalFlowList;
