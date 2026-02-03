import {ReactElement} from 'react';
import {IconEye, IconLink, IconQrcode} from '@tabler/icons-react';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const noop = () => {
	// click placeholder for now
};

const CareerFairEventsCardExtraActions = (): ReactElement => {
	return (
		<>
			<KbCardActionButton icon={IconLink} color={LAYOUT_COLORS.BLACK} onClick={noop} />
			<KbCardActionButton icon={IconEye} color={LAYOUT_COLORS.BLACK} onClick={noop} />
			<KbCardActionButton icon={IconQrcode} color={LAYOUT_COLORS.BLACK} onClick={noop} />
		</>
	);
};

export default CareerFairEventsCardExtraActions;
