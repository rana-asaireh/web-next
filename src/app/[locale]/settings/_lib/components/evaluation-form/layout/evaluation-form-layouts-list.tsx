'use client';

import {useTranslations} from 'next-intl';
import {SimpleGrid} from '@mantine/core';
import React from 'react';
import {useEvaluationFormLayouts} from '@settings/_lib/components/evaluation-form/layout/hooks/use-evaluation-form-layouts';
import {useEvaluationFormLayoutsActions} from '@settings/_lib/components/evaluation-form/layout/hooks/use-evaluation-form-layouts-actions';
import {IEvaluationFormLayout} from '@settings/_lib/models/evaluation-form.interface';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {EvaluationFormLayoutsHeaderActions} from '@settings/_lib/components/evaluation-form/layout/evaluation-form-layouts-header-actions';
import {EVALUATION_FORM_API_LINKS} from '@settings/_lib/constants/api';

export const EvaluationFormLayoutsList = (): React.ReactElement => {
	const t = useTranslations('evaluation_form');
	const tSettings = useTranslations('settings');
	const {isLoading, layoutsRequiredPermissions, layoutsData, layoutsError} = useEvaluationFormLayouts();
	const {onClickEditButton, onClickDeleteButton} = useEvaluationFormLayoutsActions();
	const {docs: layouts, totalDocs, page, pages} = layoutsData || {};

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={pages}
			totalDocs={totalDocs}
			headerSecondaryChildren={<EvaluationFormLayoutsHeaderActions />}
			searchResetConfig={{
				keysToRevalidate: [EVALUATION_FORM_API_LINKS.EVALUATION_FORM_LAYOUTS_LIST]
			}}
			searchCustomConfigs={{customSearchKey: 'name'}}
			error={layoutsError}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
				{layouts?.map((layout: IEvaluationFormLayout) => (
					<KbListSecondaryCard
						t={t}
						subTitle={layout.active ? tSettings('active') : tSettings('inactive')}
						subTitleSchema={{c: layout.active ? 'success' : 'danger'}}
						item={{
							...layout,
							canDeleted: !layout.active && !layout?.deleted,
							canRestore: layout?.deleted
						}}
						key={layout._id}
						onClickDeleteButton={() =>
							onClickDeleteButton({item: layout, actionType: layout.deleted ? 'restore' : 'delete'})
						}
						onClickEditButton={() => onClickEditButton({item: layout})}
						requiredPermissions={layoutsRequiredPermissions}
						titleSchema={{fw: 500}}
					/>
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};
