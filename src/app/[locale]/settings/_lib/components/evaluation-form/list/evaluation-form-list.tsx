'use client';

import {SimpleGrid} from '@mantine/core';
import React from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useEvaluationFormList} from '@settings/_lib/hooks/evaluation-form/use-evaluation-form-list';
import {EvaluationFormListCard} from './evaluation-form-list-card';
import {EvaluationFormListHeader} from './evaluation-form-list-header';
import {IEvaluationForm} from '@settings/_lib/models/evaluation-form.interface';
import {useEvaluationFormListActions} from '@settings/_lib/hooks/evaluation-form/use-evaluation-form-list-actions';
import {EVALUATION_FORM_API_LINKS} from '@settings/_lib/constants/api';

export const EvaluationFormList = (): React.ReactElement => {
	const {isLoading, evaluationFormsData, error} = useEvaluationFormList();
	const {docs: evaluationForms = [], totalDocs, page, totalPages} = evaluationFormsData || {};
	const {onClickCreateButton} = useEvaluationFormListActions();

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			error={error}
			headerSecondaryChildren={<EvaluationFormListHeader handleCreate={onClickCreateButton} />}
			numberOfRightActions={2}
			searchResetConfig={{keysToRevalidate: [EVALUATION_FORM_API_LINKS.GET_ALL]}}
			searchCustomConfigs={{customSearchKey: 'name'}}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
				{evaluationForms?.map((evaluationForm: IEvaluationForm) => (
					<EvaluationFormListCard key={evaluationForm._id} evaluationForm={evaluationForm} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};
