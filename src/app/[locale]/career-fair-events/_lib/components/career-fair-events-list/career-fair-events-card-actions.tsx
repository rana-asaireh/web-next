import {ReactElement} from 'react';
import {IconEye, IconLink, IconQrcode} from '@tabler/icons-react';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ICareerFairEventsCardExtraActions} from '@career/_lib/models/career-fair-events.interface';
import useCareerFairEventActions from '@career/_lib/hooks/career-fair-events-list/use-career-fair-event-actions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {CAREER_FAIR_EVENTS_PERMISSIONS} from '@career/_lib/permissions/career-fair-events.permissions';

const CareerFairEventsCardExtraActions = ({
	careerFairEvent,
	handleShareLinkClick,
	handleQrCodeClick,
	canViewDetails
}: ICareerFairEventsCardExtraActions): ReactElement => {
	const {onClickViewDetailsButton} = useCareerFairEventActions();

	return (
		<>
			<KbCardActionButton
				icon={IconQrcode}
				color={LAYOUT_COLORS.BLACK}
				onClick={() => handleQrCodeClick?.(careerFairEvent)}
			/>
			<KbCardActionButton
				icon={IconLink}
				color={LAYOUT_COLORS.BLACK}
				onClick={() => handleShareLinkClick?.(careerFairEvent)}
			/>
			<KbProtected
				isVisible={
					CAREER_FAIR_EVENTS_PERMISSIONS.canShowCareerFairEventsDetails().requiredPermissions &&
					canViewDetails
				}
			>
				<KbCardActionButton
					icon={IconEye}
					color={LAYOUT_COLORS.BLACK}
					onClick={() => onClickViewDetailsButton({id: careerFairEvent._id})}
				/>
			</KbProtected>
		</>
	);
};

export default CareerFairEventsCardExtraActions;
