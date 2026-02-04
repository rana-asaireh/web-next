'use client';

import {SimpleGrid} from '@mantine/core';
import React from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useInterviewCustomizingFieldsList} from '@settings/_lib/hooks/interview-settings-customizing-fields/use-interview-customizing-fields-list';
import {InterviewSettingsCustomizingFieldsCard} from './interview-settings-customizing-fields-card';
import {InterviewSettingsCustomizingFieldsHeaderActions} from './interview-settings-customizing-fields-header-actions';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {useInterviewCustomizingFieldsActions} from '@settings/_lib/hooks/interview-settings-customizing-fields/use-interview-customizing-fields-actions';
import {INTERVIEW_EXTRA_FIELDS_API_LINKS} from '@settings/_lib/constants/api';

export const InterviewSettingsCustomizingFieldsList = (): React.ReactElement => {
	const {isLoading, inputFieldsData, errors} = useInterviewCustomizingFieldsList();
	const {docs: inputFields, totalDocs, page, totalPages} = inputFieldsData || {};
	const {onClickCreateButton} = useInterviewCustomizingFieldsActions();

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			error={errors}
			headerSecondaryChildren={
				<InterviewSettingsCustomizingFieldsHeaderActions handleCreate={onClickCreateButton} />
			}
			searchResetConfig={{
				keysToRevalidate: [INTERVIEW_EXTRA_FIELDS_API_LINKS.GET_ALL]
			}}
			numberOfRightActions={2}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
				{inputFields?.map((inputField: IInputBuilderData) => (
					<InterviewSettingsCustomizingFieldsCard key={inputField._id} inputField={inputField} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};
