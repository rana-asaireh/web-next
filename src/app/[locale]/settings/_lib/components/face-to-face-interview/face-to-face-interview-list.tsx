'use client';

import {SimpleGrid} from '@mantine/core';
import React from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useFaceToFaceInterviewList} from '@settings/_lib/hooks/face-to-face-interview/use-face-to-face-interview-list';
import {FaceToFaceInterviewCard} from './face-to-face-interview-card';
import {FaceToFaceInterviewHeaderActions} from './face-to-face-interview-header-actions';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {useFaceToFaceInterviewActions} from '@settings/_lib/hooks/face-to-face-interview/use-face-to-face-interview-actions';
import {FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS} from '@settings/_lib/constants/api';

export const FaceToFaceInterviewList = (): React.ReactElement => {
	const {isLoading, inputFieldsData, error} = useFaceToFaceInterviewList();

	const {docs: inputFields, totalDocs, page, totalPages} = inputFieldsData || {};
	const {onClickCreateButton} = useFaceToFaceInterviewActions();

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			error={error}
			headerSecondaryChildren={<FaceToFaceInterviewHeaderActions handleCreate={onClickCreateButton} />}
			searchResetConfig={{
				keysToRevalidate: [FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS.GET_ALL]
			}}
			numberOfRightActions={2}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
				{inputFields?.map((inputField: IInputBuilderData) => (
					<FaceToFaceInterviewCard key={inputField._id} inputField={inputField} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};
