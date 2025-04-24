import JbModal from '@/core/ui/components/jb-modal/jb-modal';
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
		<JbModal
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
		>
			<Text>{t('share_offer_confirmation_message')}</Text>
		</JbModal>
	);
};

export default RegenerateOfferConfirmationModal;
