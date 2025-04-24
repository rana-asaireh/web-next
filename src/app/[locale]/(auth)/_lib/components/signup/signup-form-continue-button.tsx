'use client';

import React from 'react';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {useTranslations} from 'next-intl';
import {useRouter} from 'next/navigation';
import {ROUTES} from '@auth/_lib/constants/constants';

const SignupFormContinueButton = (): React.ReactNode => {
	const router = useRouter();
	const t = useTranslations('auth');
	const continueButtonSchema: IJbButton = {
		label: t('continue')
	};

	const routeToEmployerRegister = (): void => {
		router.push(ROUTES.EMPLOYER_REGISTER);
	};

	return (
		<JbButton
			schema={continueButtonSchema}
			onClick={routeToEmployerRegister}
		/>
	);
};

export default SignupFormContinueButton;
