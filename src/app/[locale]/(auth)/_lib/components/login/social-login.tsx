'use client';

import React from 'react';
import {Group, Divider} from '@mantine/core';
import {
	IconBrandLinkedin,
	IconBrandFacebook,
	IconBrandWindows
} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {IKbButton, KbButton} from '@bloovo/web-core/ui';

const socialButtons = [
	{icon: <IconBrandLinkedin size={26} />, key: 'linkedin'},
	{icon: <IconBrandFacebook size={26} />, key: 'facebook'},
	{icon: <IconBrandWindows size={26} />, key: 'microsoft'}
];

const socialMediaButtonSchema: IKbButton = {
	variant: 'outline',
	radius: 'md'
};

const SocialLogin: React.FC = () => {
	const t = useTranslations('auth');

	return (
		<>
			<Divider label={t('or_continue_with')} labelPosition="center" />
			<Group justify="space-between" grow>
				{socialButtons.map((button) => (
					<KbButton
						key={button.key}
						schema={{
							...socialMediaButtonSchema,
							children: button.icon
						}}
					/>
				))}
			</Group>
		</>
	);
};

export default SocialLogin;
