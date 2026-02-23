'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {useLogoutAll} from '@users/_lib/hooks/account-settings/use-logout-all';
import LoginActivityLogoutModal from '@users/_lib/components/account-settings/login-activity-logout-modal';

export const LoginActivityLogoutAll = ({revalidateUrl}: {revalidateUrl: string}): React.ReactElement => {
	const t = useTranslations('user_settings');
	const {loading, openModal, closeModal, handleLogout, isOpenLogoutModal} = useLogoutAll({
		revalidateUrl
	});

	return (
		<>
			<KbButton
				schema={{
					label: t('logout_all'),
					type: 'button',
					size: 'lg',
					fullWidth: false
				}}
				onClick={openModal}
			/>
			<LoginActivityLogoutModal
				opened={isOpenLogoutModal}
				onClose={closeModal}
				onSubmit={handleLogout}
				title={t('logout_all_modal_title')}
				body={t('logout_all_modal_body')}
				loading={loading}
			/>
		</>
	);
};

export default LoginActivityLogoutAll;
