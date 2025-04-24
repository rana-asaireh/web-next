import JbButton from '@/core/ui/components/jb-button/jb-button';
import {ButtonGroup} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {OfferType} from '@jobs/_lib/components/hiring-process/models/hiring-process.type';
import {useViewportSize} from '@mantine/hooks';
import {SCREEN_LG_SIZE} from '@/core/ui/theme/constants';
import {OFFER_TYPES} from '@jobs/_lib/constants/hiring-process';
import {getButtonVariant} from '@jobs/_lib/utils/hiring-process/offer';

const OfferTypeSelector: React.FC<{
	offerType: OfferType;
	disabled?: boolean;
	onOfferTypeChange: (type: OfferType) => void;
}> = ({offerType, disabled, onOfferTypeChange}) => {
	const t = useTranslations('hiring_process');
	const {width} = useViewportSize();

	return (
		<ButtonGroup w={width < SCREEN_LG_SIZE ? '100%' : '40%'}>
			<JbButton
				schema={{
					label: t('upload_offer'),
					variant: getButtonVariant({
						currentType: OFFER_TYPES.FILE,
						offerType
					}),
					disabled
				}}
				onClick={() => onOfferTypeChange(OFFER_TYPES.FILE as OfferType)}
			/>
			<JbButton
				schema={{
					label: t('generate_offer'),
					variant: getButtonVariant({
						currentType: OFFER_TYPES.LETTER,
						offerType
					}),
					disabled
				}}
				onClick={() =>
					onOfferTypeChange(OFFER_TYPES.LETTER as OfferType)
				}
			/>
		</ButtonGroup>
	);
};

export default OfferTypeSelector;
