import {ReactElement} from 'react';
import {IconEye, IconLink, IconQrcode} from '@tabler/icons-react';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ICareerFairEvent} from '@career/_lib/models/career-fair-events.interface';
import useCareerFairEventActions from '@career/_lib/hooks/career-fair-events-list/use-career-fair-event-actions';

const noop = () => {
	// click placeholder for now
};

type CareerFairEventsCardExtraActionsProps = {
	careerFairEvent: ICareerFairEvent;
	onShareLinkClick?: (event: ICareerFairEvent) => void;
};

const CareerFairEventsCardExtraActions = ({
	careerFairEvent,
	onShareLinkClick
}: CareerFairEventsCardExtraActionsProps): ReactElement => {
	const {onClickViewDetailsButton} = useCareerFairEventActions();

	return (
		<>
			<KbCardActionButton icon={IconQrcode} color={LAYOUT_COLORS.BLACK} onClick={noop} />
			<KbCardActionButton
				icon={IconLink}
				color={LAYOUT_COLORS.BLACK}
				onClick={() => onShareLinkClick?.(careerFairEvent)}
			/>
			<KbCardActionButton
				icon={IconEye}
				color={LAYOUT_COLORS.BLACK}
				onClick={() => onClickViewDetailsButton({id: careerFairEvent._id})}
			/>
		</>
	);
};

export default CareerFairEventsCardExtraActions;
