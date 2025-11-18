import {SimpleGrid} from '@mantine/core';
import React from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useInterviewExtraFieldsList} from '@settings/_lib/hooks/interview-extra-fields/use-interview-extra-fields-list';
import {InterviewExtraFieldsCard} from './interview-extra-fields-card';
import {InterviewExtraFieldsHeaderActions} from './interview-extra-fields-header-actions';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {useInterviewExtraFieldsActions} from '@settings/_lib/hooks/interview-extra-fields/use-interview-extra-fields-actions';

export const InterviewExtraFieldsList = (): React.ReactElement => {
	const {isLoading, extraFieldsData} = useInterviewExtraFieldsList();

	const {
		docs: extraFields,
		totalDocs,
		page,
		totalPages
	} = extraFieldsData || {};
	const {onClickAddButton} = useInterviewExtraFieldsActions();

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			headerSecondaryChildren={
				<InterviewExtraFieldsHeaderActions
					handleCreate={onClickAddButton}
				/>
			}
			numberOfRightActions={2}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
				{extraFields?.map((extraField: IInputBuilderData) => (
					<InterviewExtraFieldsCard
						key={extraField._id}
						extraField={extraField}
					/>
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};
