'use client';

import {useTranslations} from 'next-intl';
import {SimpleGrid} from '@mantine/core';
import React from 'react';
import {useEvaluationFormLayouts} from '@settings/_lib/hooks/use-evaluation-form-layouts';
import {IEvaluationFormLayout} from '@settings/_lib/models/evaluation-form-layouts-interface';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {IconFileText} from '@tabler/icons-react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {EvaluationFormLayoutsHeaderActions} from '@settings/_lib/components/evaluation-form/layout/evaluation-form-layouts-header-actions';
import {EVALUATION_FORM_LAYOUTS_API_LINKS} from '@settings/_lib/constants/api';

export const EvaluationFormLayoutsList = (): React.ReactElement => {
	const t = useTranslations('evaluation_form_layout');
	const tSettings = useTranslations('settings');
	const {
		isLoading,
		handleDeleteConfirm,
		handleEdit,
		layoutsRequiredPermissions,
		layoutsData,
		handleCreateLayout,
		layoutsError
	} = useEvaluationFormLayouts();

	const {docs: layouts, totalDocs, page, pages} = layoutsData || {};

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={pages}
			totalDocs={totalDocs}
			headerSecondaryChildren={<EvaluationFormLayoutsHeaderActions handleCreateLayout={handleCreateLayout} />}
			searchResetConfig={{
				keepQueryParams: ['status', 'term'],
				keysToRevalidate: [EVALUATION_FORM_LAYOUTS_API_LINKS.EVALUATION_FORM_LAYOUTS_LIST]
			}}
			searchCustomConfigs={{customSearchKey: 'name'}}
			error={layoutsError}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
				{layouts?.map((layout: IEvaluationFormLayout) => (
					<KbListSecondaryCard
						t={t}
						title={layout.name}
						subTitle={layout.active ? tSettings('active') : tSettings('inactive')}
						subTitleSchema={{c: layout.active ? 'success' : 'danger'}}
						item={{
							...layout,
							canDeleted: !layout.active && !layout?.deleted,
							canRestore: layout?.deleted
						}}
						key={layout._id}
						allowedUserTypes={[]}
						onClickDeleteButton={() => handleDeleteConfirm({item: layout})}
						actionsModalSchema={{
							type: 'danger',
							closeIcon: true
						}}
						onClickEditButton={() => handleEdit({layoutId: layout._id})}
						icon={<IconFileText stroke={1.5} size={20} />}
						requiredPermissions={layoutsRequiredPermissions}
						titleSchema={{fw: 500}}
					/>
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};
