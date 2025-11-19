'use client';

import React, {ReactNode} from 'react';
import FaceToFaceInterviewForm from '@settings/_lib/components/face-to-face-interview/face-to-face-interview-form';
import {Stack} from '@mantine/core';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {useTranslations} from 'next-intl';
import {INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES} from '@settings/_lib/constants/routes.constants';

const FaceToFaceInterviewCreatePage = (): ReactNode => {
	const t = useTranslations('face_to_face_interview');

	return (
		<Stack>
			<KbBackWithTitle
				withBack
				title={t('create_new_field')}
				route={INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.LIST}
				withLocale
			/>
			<FaceToFaceInterviewForm />
		</Stack>
	);
};

export default FaceToFaceInterviewCreatePage;
