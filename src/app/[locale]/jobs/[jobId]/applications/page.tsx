'use client';

import {use} from 'react';
import {Flex, Grid, GridCol, Stack} from '@mantine/core';
import {jobApplicationsPrimaryFilterSchema} from '@jobs/_lib/utils/job-applications-primary-filter-schema';
import JobApplicationsList from '@jobs/_lib/components/job-applications/job-applications-list';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import ApplicationsLoading from './loading';
import UploadCV from '@jobs/_lib/components/upload-cv/upload-cv';
import {useTranslations} from 'next-intl';
import {IconFileTextAi} from '@tabler/icons-react';
import {JOBS_ROUTES} from '@jobs/_lib/constants/constants';
import {StepperWrapper} from '@jobs/[jobId]/applications/stepper-wrapper/stepper-wrapper';
import {IJobApplications} from '@jobs/_lib/models/job-applications';
import {
	convertSearchParamsToQueryString,
	updateSearchParamsWithValidLimit
} from '@bloovo/web-core/utils';
import JobSortApplicants from '@jobs/_lib/components/job-sort-applicants/job-sort-applicants';
import ApplicantsFormWrapper from '@jobs/_lib/components/job-applications/applicants-form-wrapper';
import {getApplicationListActionSchema} from '@jobs/_lib/utils/application-list-action-schema';
import {getJobseekerIds} from '@jobs/_lib/utils/applications';
import {useJobs} from '@jobs/_lib/hooks/use-jobs';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {
	IKbButton,
	KbButton,
	KbNoResultWrapper,
	KbScrollToTopWrapper,
	KbSelectAllAndCurrentPageButtonWrapper
} from '@bloovo/web-core/ui';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {KbPrimaryFilterCardWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-primary-filter-card-wrapper';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const Applications = (props: {
	params: Promise<{jobId: string}>;
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	let searchParams = updateSearchParamsWithValidLimit({
		searchParams: use(props.searchParams)
	});
	const params = use(props.params);
	const jobId = params['jobId'];
	searchParams = {...searchParams, jobPost: jobId};
	const t = useTranslations('jobs');
	const suggestedCandidatesButtonSchema: IKbButton = {
		label: t('suggested_candidates'),
		fullWidth: true,
		variant: 'secondary_green',
		leftSection: <IconFileTextAi size={25} />
	};
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading} = useKbFetch<IJobApplications>({
		url: JOBS_API_LINKS.JOB_APPLICATIONS_LIST + queryString
	});
	const applicationListActionSchema = getApplicationListActionSchema();
	const applicationsIds = getJobseekerIds({applications: data?.docs});
	const {isJobStatusDraft, loading} = useJobs({
		jobPostId: params?.['jobId'] as string
	});
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();

	return (
		<KbScrollToTopWrapper>
			<Grid>
				<GridCol span={12}>
					<StepperWrapper></StepperWrapper>
				</GridCol>
				<GridCol span={{sm: 5, lg: 3}} pe={0}>
					<KbPrimaryFilterCardWrapper
						filterSchema={jobApplicationsPrimaryFilterSchema({t})}
						apiLink={JOBS_API_LINKS.JOB_APPLICATIONS_LIST}
						searchParamsUrl={searchParams}
					/>
				</GridCol>
				<GridCol span={{sm: 7, lg: 9}}>
					<ApplicantsFormWrapper>
						<Stack h="100%" gap="sm">
							<Grid m="sm" justify="space-between">
								<GridCol span={{base: 12, md: 5}} p={0}>
									<KbTopSearchPrimaryInput
										resetConfig={{
											resetAdvanceFilter: true,
											keepQueryParams: [
												'stage',
												'sort',
												'search'
											],
											canReset: true
										}}
									/>
								</GridCol>
								<GridCol span={{base: 12, md: 'content'}} p={0}>
									<Flex
										justify="flex-end"
										direction={{base: 'column', sm: 'row'}}
										gap="sm"
									>
										<KbLink
											href={JOBS_ROUTES.SUGGESTED_CANDIDATE(
												jobId
											)}
											requiredPermissions={[
												USER_PERMISSIONS.VIEW_SUGGESTED_CANDIDATES
											]}
											allowedUserTypes={[
												USER_TYPE.EMPLOYER
											]}
											styleProps={{w: '100%'}}
										>
											<KbProtectedButton
												requiredPermissions={[
													USER_PERMISSIONS.VIEW_JOB_APPLICATIONS,
													USER_PERMISSIONS.VIEW_SUGGESTED_CANDIDATES
												]}
												allowedUserTypes={[
													USER_TYPE.EMPLOYER,
													USER_TYPE.ADMIN
												]}
											>
												<KbButton
													schema={
														suggestedCandidatesButtonSchema
													}
												/>
											</KbProtectedButton>
										</KbLink>
										{!loading && !isJobStatusDraft && (
											<UploadCV jobId={jobId} />
										)}
									</Flex>
								</GridCol>
							</Grid>
							<Flex
								gap="sm"
								justify="space-between"
								direction={{
									base: 'column-reverse',
									sm: 'column',
									lg: 'row'
								}}
							>
								<KbSelectAllAndCurrentPageButtonWrapper
									actionsCard={applicationListActionSchema}
									pages={data?.pages}
									listIds={applicationsIds}
									page={data?.page}
									isAllowedUserTypeToPerformAction={
										isAllowedUserTypeToPerformAction
									}
								/>
								<JobSortApplicants />
							</Flex>
							{!!data?.docs?.length && (
								<JobApplicationsList
									searchParams={searchParams}
								/>
							)}
							{isLoading && <ApplicationsLoading />}
							{!data?.docs?.length && !isLoading && (
								<KbNoResultWrapper />
							)}
						</Stack>
					</ApplicantsFormWrapper>
				</GridCol>
			</Grid>
		</KbScrollToTopWrapper>
	);
};

export default Applications;
