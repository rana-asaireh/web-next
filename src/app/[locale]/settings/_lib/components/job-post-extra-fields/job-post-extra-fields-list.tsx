'use client';

import {SimpleGrid} from '@mantine/core';
import React from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useJobPostExtraFieldsList} from '@settings/_lib/hooks/job-post-extra-fields/use-job-post-extra-fields-list';
import {JobPostExtraFieldsCard} from './job-post-extra-fields-card';
import {JobPostExtraFieldsHeaderActions} from './job-post-extra-fields-header-actions';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {useJobPostExtraFieldsActions} from '@settings/_lib/hooks/job-post-extra-fields/use-job-post-extra-fields-actions';
import {JOB_POST_EXTRA_FIELDS_API_LINKS} from '@settings/_lib/constants/api';

export const JobPostExtraFieldsList = (): React.ReactElement => {
	const {isLoading, extraFieldsData, errors} = useJobPostExtraFieldsList();

	const {
		docs: extraFields,
		totalDocs,
		page,
		totalPages
	} = extraFieldsData || {};
	const {onClickAddButton} = useJobPostExtraFieldsActions();

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			error={errors}
			pages={totalPages}
			totalDocs={totalDocs}
			headerSecondaryChildren={
				<JobPostExtraFieldsHeaderActions
					handleCreate={onClickAddButton}
				/>
			}
			numberOfRightActions={2}
			searchResetConfig={{
				keysToRevalidate: [JOB_POST_EXTRA_FIELDS_API_LINKS.GET_ALL]
			}}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
				{extraFields?.map((extraField: IInputBuilderData) => (
					<JobPostExtraFieldsCard
						key={extraField._id}
						extraField={extraField}
					/>
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};
