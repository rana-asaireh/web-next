'use client';

import React, {ReactNode} from 'react';
import {Stack, Center} from '@mantine/core';
import {useRouter} from 'next/navigation';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import {ROUTES} from '@auth/_lib/constants/constants';
import {revalidateByPath} from '@core/actions/revalidation-actions';
import {useTranslations} from 'next-intl';

const JbPageFeedback = ({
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

	const feedbackPageButton: IJbButton = {
		label: buttonTitle || t('back'),
		fullWidth: false
	};
	const handleButtonClick = () => {
		if (onClick) {
			onClick();
		} else {
			revalidateByPath({path: route}).then(() => router.push(route));
		}
	};

	return (
		<Center h="90vh">
			<Stack gap="sm" align="center">
				{icon}
				{title}
				{subtitle}
				{buttonTitle && (
					<JbButton
						schema={feedbackPageButton}
						onClick={handleButtonClick}
					/>
				)}
			</Stack>
		</Center>
	);
};

export default JbPageFeedback;
