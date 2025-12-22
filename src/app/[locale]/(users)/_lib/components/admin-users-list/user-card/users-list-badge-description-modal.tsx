import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';

const UsersListBadgeDescriptionModal = ({
	description,
	opened,
	openModal,
	closeModal
}: {
	description: string;
	opened: boolean;
	openModal: () => void;
	closeModal: () => void;
}): React.ReactNode => {
	const t = useTranslations('users_list');
	const tCore = useTranslations('core');

	return (
		<KbModal
			opened={opened}
			setOpened={openModal}
			onCloseModal={closeModal}
			modalSchema={{
				type: 'info',
				title: t('badge_description_modal_title'),
				closeIcon: true,
				closeLabel: tCore('close')
			}}
		>
			<Text size="md">{description}</Text>
		</KbModal>
	);
};

export default UsersListBadgeDescriptionModal;
