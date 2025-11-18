import {SimpleGrid} from '@mantine/core';
import React from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useInterviewCustomizingFieldsList} from '@settings/_lib/hooks/interview-extra-fields/use-interview-customizing-fields-list';
import {InterviewSettingsCustomizingFieldsCard} from './interview-settings-customizing-fields-card';
import {InterviewSettingsCustomizingFieldsHeaderActions} from './interview-settings-customizing-fields-header-actions';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {useInterviewCustomizingFieldsActions} from '@settings/_lib/hooks/interview-extra-fields/use-interview-customizing-fields-actions';

export const InterviewSettingsCustomizingFieldsList =
	(): React.ReactElement => {
		const {isLoading, extraFieldsData} =
			useInterviewCustomizingFieldsList();

		const {
			docs: extraFields,
			totalDocs,
			page,
			totalPages
		} = extraFieldsData || {};
		const {onClickAddButton} = useInterviewCustomizingFieldsActions();

		return (
			<KbPrimaryListLayout
				isLoading={isLoading}
				page={page}
				pages={totalPages}
				totalDocs={totalDocs}
				headerSecondaryChildren={
					<InterviewSettingsCustomizingFieldsHeaderActions
						handleCreate={onClickAddButton}
					/>
				}
				numberOfRightActions={2}
			>
				<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
					{extraFields?.map((extraField: IInputBuilderData) => (
						<InterviewSettingsCustomizingFieldsCard
							key={extraField._id}
							extraField={extraField}
						/>
					))}
				</SimpleGrid>
			</KbPrimaryListLayout>
		);
	};
