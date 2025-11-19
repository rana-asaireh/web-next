'use client';

import {use} from 'react';
import {Stack} from '@mantine/core';
import FaceToFaceInterviewForm from '@settings/_lib/components/face-to-face-interview/face-to-face-interview-form';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {formatInputBuilderItemFormDefaultValue} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import InputBuilderFormLoading from '@settings/_lib/components/input-builder/input-builder-form-loading';
import {INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES} from '@/app/[locale]/settings/_lib/constants/routes.constants';

const FaceToFaceInterviewUpdatePage = ({
	params
}: {
	params: Promise<{id: string}>;
}): React.ReactNode => {
	const {id} = use(params);
	const t = useTranslations('face_to_face_interview');

	// Fetch extra field data
	const {data: faceToFaceFieldData} = useKbFetch<IInputBuilderData>({
		url: FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS.GET_BY_ID(id)
	});

	if (!faceToFaceFieldData) {
		return <InputBuilderFormLoading />;
	}

	const formattedData = formatInputBuilderItemFormDefaultValue({
		inputBuilderItem: faceToFaceFieldData
	});

	return (
		<Stack>
			<KbBackWithTitle
				title={t('update_field')}
				withBack={true}
				route={INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.LIST}
				withLocale
			/>

			<FaceToFaceInterviewForm faceToFaceFieldData={formattedData} />
		</Stack>
	);
};

export default FaceToFaceInterviewUpdatePage;
