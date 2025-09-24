'use client';

import React, {ReactNode} from 'react';
import {Stack, Center} from '@mantine/core';
import {useRouter} from 'next/navigation';
import {ROUTES} from '@auth/_lib/constants/routes.constants';
import {useTranslations} from 'next-intl';
import {KbButton, IKbButton} from '@bloovo/web-core/ui';

const KbPageFeedback = ({
	title,
	subtitle,
	buttonTitle,
	icon,
	route = ROUTES.LOGIN,
	onClick
}: {
	title?: React.ReactNode;
	subtitle?: React.ReactNode;
	buttonTitle?: string;
	icon: React.ReactNode;
	route?: string;
	onClick?: () => void;
}): ReactNode => {
	const t = useTranslations('core');
	const router = useRouter();

	const feedbackPageButton: IKbButton = {
		label: buttonTitle || t('back'),
		fullWidth: false
	};
	const handleButtonClick = () => {
		if (onClick) {
			onClick();
		} else {
			router.push(route);
		}
	};

	return (
		<Center h="90vh">
			<Stack gap="sm" align="center">
				{icon}
				{title}
				{subtitle}
				{buttonTitle && (
					<KbButton
						schema={feedbackPageButton}
						onClick={handleButtonClick}
					/>
				)}
			</Stack>
		</Center>
	);
};

export default KbPageFeedback;
