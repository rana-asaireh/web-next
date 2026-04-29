'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {formatDate} from '@bloovo/web-core/utils';
import {IconBriefcaseFilled} from '@tabler/icons-react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useLocale, useTranslations} from 'next-intl';
import {useJobTemplates} from '@jobs/_lib/hooks/job-templates/use-job-templates';
import {JOB_TEMPLATES_APIS} from '@jobs/_lib/constants/apis';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {JobTemplatesHeader} from '@locale/jobs/_lib/components/job-templates/job-templates-header';

const JobTemplates = (): React.ReactElement => {
	const locale = useLocale();
	const t = useTranslations('job_templates');
	const {
		jobTemplatesData,
		isLoading,
		jobTemplatesError,
		onSubmit,
		onClickEditButton,
		jobTemplatesRequiredPermissions
	} = useJobTemplates();
	const {docs: jobTemplates, totalDocs, page, pages} = jobTemplatesData || {};

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={pages}
			totalDocs={totalDocs}
			headerSecondaryChildren={<JobTemplatesHeader />}
			searchResetConfig={{
				keepQueryParams: ['status', 'name'],
				keysToRevalidate: [JOB_TEMPLATES_APIS.GET_JOB_TEMPLATES_LIST]
			}}
			searchCustomConfigs={{customSearchKey: 'name'}}
			error={jobTemplatesError}
		>
			<SimpleGrid cols={{base: 1, lg: 2}}>
				{jobTemplates?.map((jobTemplate) => (
					<KbListSecondaryCard
						t={t}
						title={jobTemplate.title}
						subTitle={t('created_on', {
							date: formatDate({dateString: jobTemplate.created_by?.at, locale})
						})}
						item={
							{
								...jobTemplate,
								canDeleted: !jobTemplate?.deleted,
								canRestore: jobTemplate?.deleted
							} as IKbListCardItem
						}
						key={jobTemplate._id}
						onClickDeleteButton={({item, actionType}) =>
							onSubmit({
								formValue: item,
								actionType: actionType as ActionType
							})
						}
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
