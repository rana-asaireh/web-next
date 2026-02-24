import React, {ReactElement} from 'react';
import {IconEye, IconLink, IconQrcode} from '@tabler/icons-react';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ICareerFairEventsCardExtraActions} from '@career/_lib/models/career-fair-events.interface';
import useCareerFairEventActions from '@career/_lib/hooks/career-fair-events-list/use-career-fair-event-actions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {CAREER_FAIR_EVENTS_PERMISSIONS} from '@career/_lib/permissions/career-fair-events.permissions';
import CareerFairEventShareModal from '@career/_lib/components/career-fair-events-list/career-fair-event-share-modal';
import CareerFairEventQrModal from '@career/_lib/components/career-fair-events-list/career-fair-event-qr-modal';
import {useDisclosure} from '@mantine/hooks';

const CareerFairEventsCardExtraActions = ({careerFairEvent}: ICareerFairEventsCardExtraActions): ReactElement => {
	const {onClickViewDetailsButton} = useCareerFairEventActions();
	const [openedQrCode, {open: openQrCode, close: closeQrCode}] = useDisclosure(false);
	const [openedShareLink, {open: openShareLink, close: closeShareLink}] = useDisclosure(false);

	return (
		<>
			<KbCardActionButton icon={IconQrcode} color={LAYOUT_COLORS.BLACK} onClick={() => openQrCode} />
			<KbCardActionButton icon={IconLink} color={LAYOUT_COLORS.BLACK} onClick={() => openShareLink} />
			<KbProtected
				requiredPermissions={
					CAREER_FAIR_EVENTS_PERMISSIONS.canShowCareerFairEventsDetails().requiredPermissions
				}
			>
				<KbCardActionButton
					icon={IconEye}
					color={LAYOUT_COLORS.BLACK}
					onClick={() => onClickViewDetailsButton({id: careerFairEvent._id})}
				/>
			</KbProtected>
			<CareerFairEventShareModal
				opened={openedShareLink}
				onClose={closeShareLink}
				eventId={careerFairEvent._id}
			/>
			<CareerFairEventQrModal opened={openedQrCode} onClose={closeQrCode} eventId={careerFairEvent._id} />
		</>
	);
};

export default CareerFairEventsCardExtraActions;
