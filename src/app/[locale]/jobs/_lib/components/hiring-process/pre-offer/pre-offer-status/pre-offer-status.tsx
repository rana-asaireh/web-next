import React, {ReactNode} from 'react';
import {GridCol, Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {useTranslations} from 'next-intl';
import {PRE_OFFER_STATUS} from '@jobs/_lib/constants/constants';
import {getStatus} from '@jobs/_lib/components/hiring-process/pre-offer/utils/pre-offer';

const PreOfferStatus = ({
	status
}: {
	status?: keyof typeof PRE_OFFER_STATUS;
}): ReactNode => {
	const t = useTranslations('hiring_process');
	const {isAccepted, isAcceptedOrRejected, isWaiting, isPending} = getStatus({
		status
	});
	const canShowPendingStatus = !status || isPending;

	return (
		<Stack gap={0}>
			{isAcceptedOrRejected && (
				<GridCol span="auto">
					<Text
						size={'md'}
						ta="end"
						fw="bold"
						c={
							isAccepted
								? LAYOUT_COLORS.SUCCESS_COLOR
								: LAYOUT_COLORS.DANGER_COLOR
						}
					>
						{t(isAccepted ? 'accepted' : 'rejected')}
					</Text>
				</GridCol>
			)}

			{canShowPendingStatus && (
				<GridCol span="auto">
					<Text
						size="md"
						ta="end"
						fw="bold"
						c={LAYOUT_COLORS.PENDING_COLOR}
					>
						{t('pending')}
					</Text>
				</GridCol>
			)}
			{isWaiting && (
				<GridCol span="auto">
					<Text
						size={'md'}
						ta="end"
						fw="bold"
						c={LAYOUT_COLORS.WAITING_COLOR}
					>
						{t('waiting_for_approval')}
					</Text>
				</GridCol>
			)}
		</Stack>
	);
};

export default PreOfferStatus;
