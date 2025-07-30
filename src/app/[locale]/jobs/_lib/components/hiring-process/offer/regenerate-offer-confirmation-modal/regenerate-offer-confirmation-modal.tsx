import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbModal} from '@bloovo/web-core/ui';
import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';

const RegenerateOfferConfirmationModal = ({
	isModalOpen,
	handleModalClose,
	handleModalSubmit
}: {
	isModalOpen: boolean;
	handleModalClose: () => void;
	handleModalSubmit: () => void;
}): React.ReactNode => {
	const t = useTranslations('hiring_process');

	return (
		<KbModal
			modalSchema={{
				size: 'sm',
				growSubmitButtons: true,
				title: t('regenerate_the_offer'),
				submitLabel: t('submit'),
				closeLabel: t('cancel')
			}}
			opened={isModalOpen}
			setOpened={handleModalClose}
			onSubmitClick={handleModalSubmit}
			allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
		>
			<Text>{t('share_offer_confirmation_message')}</Text>
		</KbModal>
	);
};

export default RegenerateOfferConfirmationModal;
