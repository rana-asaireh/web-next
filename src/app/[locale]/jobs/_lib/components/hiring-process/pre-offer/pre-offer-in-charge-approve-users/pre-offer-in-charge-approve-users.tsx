import React, {ReactNode} from 'react';
import {Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {PRE_OFFER_STATUS} from '@jobs/_lib/constants/constants';
import {useFormatter, useTranslations} from 'next-intl';
import {
	getLevel1InchargeTranslationKey,
	getStatus,
	translateInChargeApproveUsersList
} from '@jobs/_lib/components/hiring-process/pre-offer/utils/pre-offer';
import {
	getApproverTextColorBasedOnStatus,
	getIncharge1TextColorBasedOnStatus,
	getIncharge2TextColorBasedOnStatus,
	getInchargeTextColorBasedOnStatus,
	getlevel1InchargeStatusColor
} from '@jobs/_lib/components/hiring-process/pre-offer/utils/incharge-approver-status-color-helper';

const PreOfferInChargeApproveUsers = ({
	status,
	level1Incharge,
	level2Incharge,
	approvers,
	rejectionReason
}: {
	status?: keyof typeof PRE_OFFER_STATUS;
	level1Incharge: string[];
	level2Incharge?: string[];
	approvers?: string[];
	rejectionReason?: string;
}): ReactNode => {
	const t = useTranslations('hiring_process');
	const {isRejected} = getStatus({status});
	const format = useFormatter();
	const inchargeTextColorBasedOnStatus = getInchargeTextColorBasedOnStatus({
		status
	});
	const incharge1TextColorBasedOnStatus = getIncharge1TextColorBasedOnStatus({
		status
	});
	const incharge2TextColorBasedOnStatus = getIncharge2TextColorBasedOnStatus({
		status
	});
	const approverTextColorBasedOnStatus = getApproverTextColorBasedOnStatus({
		status
	});

	const level2Length = level2Incharge?.length;

	const canShowRejectionReason = isRejected && rejectionReason;

	return (
		<Stack w="100%">
			{!!level1Incharge?.length && (
				<Text
					c={getlevel1InchargeStatusColor({
						level2Length,
						incharge1TextColorBasedOnStatus,
						inchargeTextColorBasedOnStatus
					})}
					fz="sm"
				>
					{t(getLevel1InchargeTranslationKey({level2Length}), {
						prefix: level1Incharge.length,
						incharge: format.list(
							translateInChargeApproveUsersList({
								t,
								userList: level1Incharge
							})
						)
					})}
				</Text>
			)}

			{!!level2Length && (
				<Text c={incharge2TextColorBasedOnStatus} fz="sm">
					{t('the_second_incharges_prefix_incharge', {
						prefix: level2Incharge.length,
						incharge: format.list(
							translateInChargeApproveUsersList({
								t,
								userList: level2Incharge
							})
						)
					})}
				</Text>
			)}

			{!!approvers?.length && (
				<Text c={approverTextColorBasedOnStatus} fz="sm">
					{t('the_approvers_prefix_approver', {
						prefix: approvers.length,
						approver: format.list(
							translateInChargeApproveUsersList({
								t,
								userList: approvers
							})
						)
					})}
				</Text>
			)}

			{canShowRejectionReason && (
				<Text fz="sm">
					{t.rich('rejected_due_to_rejection_reason', {
						rejection: (chunks) => (
							<Text
								fz="sm"
								component="span"
								c={LAYOUT_COLORS.DANGER_COLOR}
							>
								{chunks}
							</Text>
						),
						rejectionReason: rejectionReason
					})}
				</Text>
			)}
		</Stack>
	);
};

export default PreOfferInChargeApproveUsers;
