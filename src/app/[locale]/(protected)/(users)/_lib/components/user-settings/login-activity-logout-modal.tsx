'use client';

import React from 'react';
import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {ILoginActivityLogoutModalProps} from '@users/_lib/models/user-settings.interface';

const LoginActivityLogoutModal: React.FC<ILoginActivityLogoutModalProps> = ({
	opened,
	onClose,
	onSubmit,
	title,
	body,
	isPending
}) => {
	const t = useTranslations('user_settings');
	const tCore = useTranslations('core');

	return (
		<KbModal
			modalSchema={{
				title,
				closeLabel: tCore('cancel'),
				submitLabel: t('logout')
			}}
			opened={opened}
			onCloseModal={onClose}
			onSubmitClick={onSubmit}
			isModalFooterDisabled={isPending}
		>
			<Text>{body}</Text>
		</KbModal>
	);
};

export default LoginActivityLogoutModal;
