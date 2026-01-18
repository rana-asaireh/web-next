'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useQuestionBuilderList} from '@settings/_lib/hooks/question-builder/use-question-builder-list';
import {useQuestionBuilderCardActions} from '@settings/_lib/hooks/question-builder/use-question-builder-actions';
import QuestionBuilderHeaderButtons from './question-builder-header-buttons';
import QuestionBuilderListLoading from './question-builder-list-loading';
import QuestionBuilderListQuestionCard from './question-builder-list-question-card';
import {QUESTION_BUILDER_API} from '@settings/_lib/constants/api';

const QuestionBuilderList = (): React.ReactElement => {
	const {questionBuilderListData, isLoadingQuestionBuilderList, questionBuilderListError} = useQuestionBuilderList();

	const {onClickCreateButton} = useQuestionBuilderCardActions();

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<QuestionBuilderHeaderButtons onClickCreateButton={onClickCreateButton} />}
			isLoading={isLoadingQuestionBuilderList}
			page={questionBuilderListData?.page}
			pages={questionBuilderListData?.totalPages}
			error={questionBuilderListError}
			totalDocs={questionBuilderListData?.totalDocs}
			numberOfRightActions={2}
			contentLoading={<QuestionBuilderListLoading />}
			searchCustomConfigs={{customSearchKey: 'name'}}
			searchResetConfig={{
				keysToRevalidate: [QUESTION_BUILDER_API.LIST]
			}}
		>
			<SimpleGrid cols={{base: 1, sm: 2, lg: 3}} spacing="sm">
				{questionBuilderListData?.docs?.map((questionBuilder) => (
					<QuestionBuilderListQuestionCard key={questionBuilder._id} questionBuilderData={questionBuilder} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default QuestionBuilderList;
