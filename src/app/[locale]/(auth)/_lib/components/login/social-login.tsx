'use client';

import React from 'react';
import {Group, Divider} from '@mantine/core';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {
	IconBrandLinkedin,
	IconBrandFacebook,
	IconBrandWindows
} from '@tabler/icons-react';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import {useTranslations} from 'next-intl';

const socialButtons = [
	{icon: <IconBrandLinkedin size={26} />, key: 'linkedin'},
	{icon: <IconBrandFacebook size={26} />, key: 'facebook'},
	{icon: <IconBrandWindows size={26} />, key: 'microsoft'}
];

const socialMediaButtonSchema: IJbButton = {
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
					<JbButton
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
