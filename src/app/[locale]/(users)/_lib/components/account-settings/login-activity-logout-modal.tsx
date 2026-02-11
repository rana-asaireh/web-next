'use client';

import React from 'react';
import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {TypeModal} from '@bloovo/web-core/ui';
import {ILoginActivityLogoutModalProps} from '@users/_lib/models/account-settings.interface';

const LoginActivityLogoutModal: React.FC<ILoginActivityLogoutModalProps> = ({
	opened,
	onClose,
	onSubmit,
	title,
	body,
	loading
}) => {
	const t = useTranslations('user_settings');
	const tCore = useTranslations('core');

	return (
		<KbModal
			modalSchema={{
				title,
				type: 'danger' as TypeModal,
				closeLabel: tCore('cancel'),
				submitLabel: t('logout')
			}}
			opened={opened}
			onCloseModal={onClose}
			onSubmitClick={onSubmit}
			isModalFooterDisabled={loading}
		>
			<Text>{body}</Text>
		</KbModal>
	);
};

export default LoginActivityLogoutModal;
