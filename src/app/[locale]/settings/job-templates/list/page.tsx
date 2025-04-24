'use client';

import {use} from 'react';
import {IconBriefcase} from '@tabler/icons-react';
import {JOB_TEMPLATES_LINKS} from '@settings/_lib/constants/api';
import {useTranslations} from 'next-intl';
import {convertSearchParamsToQueryString} from '@/core/utils/general';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {Box, Flex, Grid, GridCol, Stack} from '@mantine/core';
import JobTemplatesHeader from '../../_lib/components/job-templates/job-templates-header/job-templates-header';
import JbNoResultWrapper from '@/core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import JbPagination from '@/core/ui/components/jb-pagination/jb-pagination';
import JbListSecondaryCard from '@/core/ui/components/jb-list-secondary-card/jb-list-secondary-card';
import JbListSecondaryCardLoading from '@/core/ui/components/jb-list-secondary-card-loading/jb-list-secondary-card-loading';
import {IJobTemplates} from '@settings/_lib/components/job-templates/models/job-templates-interface';
import {useJobTemplateItem} from '@settings/_lib/components/job-templates/hooks/use-job-template-item';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';

const JobTemplates = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const searchParams = use(props.searchParams);
	const t = useTranslations('job_templates');

	const {onClickDeleteButton, onClickEditButton} = useJobTemplateItem();
	const queryString = convertSearchParamsToQueryString({
		searchParams
	});
	const {data, isLoading} = useJbFetch<IJobTemplates>({
		url: `${JOB_TEMPLATES_LINKS.JOB_TEMPLATES_LIST}${queryString}`
	});
	const jobTemplateDocs = data?.docs;

	return (
		<Stack>
			<JobTemplatesHeader
				revalidateApiKey={JOB_TEMPLATES_LINKS.JOB_TEMPLATES_LIST}
			/>
			{isLoading && <JbListSecondaryCardLoading />}
			{!!jobTemplateDocs?.length && (
				<Grid gutter="sm">
					{jobTemplateDocs?.map((item) => (
						<GridCol span={{sm: 6, lg: 4}} key={item._id}>
							<JbListSecondaryCard
								item={item}
								icon={<IconBriefcase />}
								t={t}
								requiredPermissions={{
									add: [
										USER_PERMISSIONS.VIEW_JOB_TEMPLATES,
										USER_PERMISSIONS.ADD_JOB_TEMPLATES
									],
									edit: [
										USER_PERMISSIONS.VIEW_JOB_TEMPLATES,
										USER_PERMISSIONS.EDIT_JOB_TEMPLATES
									],
									deleteRestore: [
										USER_PERMISSIONS.VIEW_JOB_TEMPLATES,
										USER_PERMISSIONS.DELETE_RESTORE_JOB_TEMPLATES
									]
								}}
								onClickDeleteButton={({actionType, item}) =>
									onClickDeleteButton({
										actionType,
										templateId: item._id
									})
								}
								onClickEditButton={({item}) =>
									onClickEditButton({
										templateId: item._id
									})
								}
							/>
						</GridCol>
					))}
				</Grid>
			)}

			{!isLoading && !jobTemplateDocs?.length && (
				<Box h={{xs: '70vh'}}>
					<JbNoResultWrapper />
				</Box>
			)}
			{!!data?.pages && (
				<Flex justify="flex-end" mt="lg">
					<JbPagination
						page={data?.page}
						pages={data?.pages}
						queryString={queryString}
					/>
				</Flex>
			)}
		</Stack>
	);
};

export default JobTemplates;
