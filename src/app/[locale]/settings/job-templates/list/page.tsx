'use client';

import {use} from 'react';
import {IconBriefcase} from '@tabler/icons-react';
import {JOB_TEMPLATES_LINKS} from '@settings/_lib/constants/api';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {Box, Flex, Grid, GridCol, Stack} from '@mantine/core';
import JobTemplatesHeader from '@settings/_lib/components/job-templates/job-templates-header/job-templates-header';
import {IJobTemplates} from '@settings/_lib/components/job-templates/models/job-templates-interface';
import {useJobTemplateItem} from '@settings/_lib/components/job-templates/hooks/use-job-template-item';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {
	KbListSecondaryCardLoading,
	KbListSecondaryCard,
	KbNoResultWrapper,
	IKbListCardItem
} from '@bloovo/web-core/ui';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';

const JobTemplates = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const searchParams = use(props.searchParams);
	const t = useTranslations('job_templates');

	const {onClickDeleteButton, onClickEditButton} = useJobTemplateItem();
	const queryString = convertSearchParamsToQueryString({
		searchParams
	});
	const {data, isLoading} = useKbFetch<IJobTemplates>({
		url: `${JOB_TEMPLATES_LINKS.JOB_TEMPLATES_LIST}${queryString}`
	});
	const jobTemplateDocs = data?.docs;
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return (
		<Stack>
			<JobTemplatesHeader
				revalidateApiKey={JOB_TEMPLATES_LINKS.JOB_TEMPLATES_LIST}
			/>
			{isLoading && <KbListSecondaryCardLoading />}
			{!!jobTemplateDocs?.length && (
				<Grid gutter="sm">
					{jobTemplateDocs?.map((item) => (
						<GridCol span={{sm: 6, lg: 4}} key={item._id}>
							<KbListSecondaryCard
								item={item as IKbListCardItem}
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
								allowedUserTypes={[
									USER_TYPE.EMPLOYER,
									USER_TYPE.ADMIN
								]}
								hasPermission={hasPermission}
								isAllowedUserTypeToPerformAction={
									isAllowedUserTypeToPerformAction
								}
							/>
						</GridCol>
					))}
				</Grid>
			)}

			{!isLoading && !jobTemplateDocs?.length && (
				<Box h={{xs: '70vh'}}>
					<KbNoResultWrapper />
				</Box>
			)}
			{!!data?.pages && (
				<Flex justify="flex-end" mt="lg">
					<KbPagination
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
