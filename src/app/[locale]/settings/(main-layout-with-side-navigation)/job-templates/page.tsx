'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {formatDate} from '@bloovo/web-core/utils';
import {IconBriefcaseFilled} from '@tabler/icons-react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useLocale, useTranslations} from 'next-intl';
import {useJobTemplates} from '@settings/_lib/hooks/job-templates/use-job-templates';
import {JobTemplatesHeaderActions} from '@settings/_lib/components/job-templates/job-templates-header-actions';
import {JOB_TEMPLATES_APIS} from '@settings/_lib/constants/api';
import {ActionsType} from '@users/_lib/models/users-group/users-group.types';

const JobTemplates = (): React.ReactElement => {
	const locale = useLocale();
	const t = useTranslations('job_templates');
	const {
		jobTemplatesData,
		isLoading,
		jobTemplatesError,
		onSubmit,
		onClickEditButton,
		jobTemplatesRequiredPermissions,
		handleCreateDoc
	} = useJobTemplates();
	const {docs: jobTemplates, totalDocs, page, pages} = jobTemplatesData || {};

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={pages}
			totalDocs={totalDocs}
			headerSecondaryChildren={<JobTemplatesHeaderActions handleCreateDoc={handleCreateDoc} />}
			searchResetConfig={{
				keepQueryParams: ['status', 'name'],
				keysToRevalidate: [JOB_TEMPLATES_APIS.GET_JOB_TEMPLATES_LIST]
			}}
			searchCustomConfigs={{customSearchKey: 'name'}}
			error={jobTemplatesError}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="md">
				{jobTemplates?.map((jobTemplate) => (
					<KbListSecondaryCard
						t={t}
						title={jobTemplate.title}
						subTitle={`${t('created_on')} ${formatDate({dateString: jobTemplate.created_by?.at, locale})}`}
						item={{
							...jobTemplate,
							canDeleted: !jobTemplate?.deleted,
							canRestore: jobTemplate?.deleted
						}}
						key={jobTemplate._id}
						onClickDeleteButton={({item, actionType}) =>
							onSubmit({
								formValue: item,
								actionType: actionType as ActionsType
							})
						}
						actionsModalSchema={{
							type: 'danger',
							closeIcon: true
						}}
						onClickEditButton={() => onClickEditButton({jobTemplateId: jobTemplate._id})}
						icon={<IconBriefcaseFilled stroke={1.5} size={20} />}
						requiredPermissions={jobTemplatesRequiredPermissions}
					/>
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default JobTemplates;
