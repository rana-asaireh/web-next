import {PRE_OFFER_STATUS} from '@jobs/_lib/constants/constants';
import {COLORS, LAYOUT_COLORS} from '@core/ui/theme/constants';

export const getInchargeTextColorBasedOnStatus = ({
	status
}: {
	status?: keyof typeof PRE_OFFER_STATUS;
}): string => {
	switch (status) {
		case PRE_OFFER_STATUS.ACCEPTED:
		case PRE_OFFER_STATUS.WAITING:
		case PRE_OFFER_STATUS.PENDING:
			return LAYOUT_COLORS.SUCCESS_COLOR;
		case PRE_OFFER_STATUS.REJECTED:
		case undefined:
			return LAYOUT_COLORS.PENDING_COLOR;
		default:
			return '';
	}
};
export const getIncharge1TextColorBasedOnStatus = ({
	status
}: {
	status?: keyof typeof PRE_OFFER_STATUS;
}): string => {
	switch (status) {
		case PRE_OFFER_STATUS.ACCEPTED:
		case PRE_OFFER_STATUS.WAITING:
		case PRE_OFFER_STATUS.PENDING:
		case PRE_OFFER_STATUS.REJECTED:
			return LAYOUT_COLORS.SUCCESS_COLOR;
		case undefined:
			return LAYOUT_COLORS.PENDING_COLOR;
		default:
			return COLORS.LIGHT_GRAY;
	}
};
export const getIncharge2TextColorBasedOnStatus = ({
	status
}: {
	status?: keyof typeof PRE_OFFER_STATUS;
}): string => {
	switch (status) {
		case PRE_OFFER_STATUS.ACCEPTED:
		case PRE_OFFER_STATUS.WAITING:
			return LAYOUT_COLORS.SUCCESS_COLOR;
		case PRE_OFFER_STATUS.PENDING:
		case PRE_OFFER_STATUS.REJECTED:
			return LAYOUT_COLORS.PENDING_COLOR;
		default:
			return COLORS.LIGHT_GRAY;
	}
};
export const getApproverTextColorBasedOnStatus = ({
	status
}: {
	status?: keyof typeof PRE_OFFER_STATUS;
}): string => {
	switch (status) {
		case PRE_OFFER_STATUS.ACCEPTED:
			return LAYOUT_COLORS.SUCCESS_COLOR;
		case PRE_OFFER_STATUS.WAITING:
			return LAYOUT_COLORS.PENDING_COLOR;
		default:
			return COLORS.LIGHT_GRAY;
	}
};
export const getlevel1InchargeStatusColor = ({
	level2Length,
	inchargeTextColorBasedOnStatus,
	incharge1TextColorBasedOnStatus
}: {
	level2Length?: number;
	incharge1TextColorBasedOnStatus: string;
	inchargeTextColorBasedOnStatus: string;
}): string => {
	return level2Length
		? incharge1TextColorBasedOnStatus
		: inchargeTextColorBasedOnStatus;
};
