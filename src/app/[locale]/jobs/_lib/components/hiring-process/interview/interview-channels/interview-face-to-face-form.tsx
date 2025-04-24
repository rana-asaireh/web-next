'use client';

import {useTranslations} from 'next-intl';
import {
	getInterviewLocationMapValueSchema,
	getInterviewLocationTypeSchema,
	getLocationEmployerListSchema
} from '@jobs/_lib/utils/hiring-process/schemas/interview-face-to-face-channel-schema';
import JbDropdownByApi from '@/core/ui/components/jb-dropdown-by-api/jb-dropdown-by-api';
import {LOCATIONS_LINKS} from '@settings/_lib/constants/api';
import {Stack} from '@mantine/core';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {INTERVIEW_LOCATIONS_TYPES} from '@jobs/_lib/constants/hiring-process';
import {Dispatch, SetStateAction, useEffect} from 'react';
import {InterviewLocationType} from '@jobs/_lib/models/hiring-process/interview.type';
import JbMap from '@/core/ui/components/jb-map/jb-map';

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
			<JbInputsRenderer inputSchema={interviewLocationTypeSchema} />
			{addressType === INTERVIEW_LOCATIONS_TYPES.MAP && (
				<>
					<JbInputsRenderer
						inputSchema={interviewLocationMapValueSchema}
					/>
					<JbMap address={mapLocationAddress || ''} />
				</>
			)}
			{addressType === INTERVIEW_LOCATIONS_TYPES.DROPDOWN && (
				<JbDropdownByApi
					schema={{
						...locationEmployerListSchema,
						fetchByApi: `${LOCATIONS_LINKS.LOCATIONS_LIST}?recordStatus=active`
					}}
				/>
			)}
		</Stack>
	);
};

export default InterviewFaceToFaceForm;
