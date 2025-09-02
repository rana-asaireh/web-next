'use client';

import {useTranslations} from 'next-intl';
import {
	getInterviewLocationMapValueSchema,
	getInterviewLocationTypeSchema,
	getLocationEmployerListSchema
} from '@jobs/_lib/utils/hiring-process/schemas/interview-face-to-face-channel-schema';
import {LOCATIONS_LINKS} from '@settings/_lib/constants/api';
import {Stack} from '@mantine/core';
import {INTERVIEW_LOCATIONS_TYPES} from '@jobs/_lib/constants/hiring-process';
import {Dispatch, SetStateAction, useEffect} from 'react';
import {InterviewLocationType} from '@jobs/_lib/models/hiring-process/interview.type';
import {KbInputsRenderer, KbMap, KbDropdownByApi} from '@bloovo/web-core/ui';

const InterviewFaceToFaceForm = ({
	addressType = INTERVIEW_LOCATIONS_TYPES.DROPDOWN,
	mapLocationAddress,
	setInterviewLocationMode
}: {
	addressType?: string;
	mapLocationAddress?: string;
	setInterviewLocationMode?: Dispatch<SetStateAction<InterviewLocationType>>;
}): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const locationEmployerListSchema = getLocationEmployerListSchema({t});
	const interviewLocationTypeSchema = getInterviewLocationTypeSchema({t});
	const interviewLocationMapValueSchema = getInterviewLocationMapValueSchema({
		t
	});

	useEffect(() => {
		if (setInterviewLocationMode) {
			setInterviewLocationMode(addressType as InterviewLocationType);
		}
	}, [addressType]);

	return (
		<Stack>
			<KbInputsRenderer inputSchema={interviewLocationTypeSchema} />
			{addressType === INTERVIEW_LOCATIONS_TYPES.MAP && (
				<>
					<KbInputsRenderer
						inputSchema={interviewLocationMapValueSchema}
					/>
					<KbMap address={mapLocationAddress || ''} />
				</>
			)}
			{addressType === INTERVIEW_LOCATIONS_TYPES.DROPDOWN && (
				<KbDropdownByApi
					schema={{
						...locationEmployerListSchema,
						// Updated to match the new fetchByApi implementation; will be revised again during page refactor
						fetchByApi: {
							api: `${LOCATIONS_LINKS.LOCATIONS_LIST}?recordStatus=active`
						}
					}}
				/>
			)}
		</Stack>
	);
};

export default InterviewFaceToFaceForm;
