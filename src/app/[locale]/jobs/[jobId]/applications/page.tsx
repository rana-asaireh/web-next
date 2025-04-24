'use client';

import {use} from 'react';
import {Flex, Grid, GridCol, Stack} from '@mantine/core';
import {jobApplicationsPrimaryFilterSchema} from '@jobs/_lib/utils/job-applications-primary-filter-schema';
import JobApplicationsList from '@jobs/_lib/components/job-applications/job-applications-list';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import PrimaryFilterCardWrapper from '@/core/ui/components/jb-primary-filter/primary-filter-card-wrapper';
import ApplicationsLoading from './loading';
import UploadCV from '@jobs/_lib/components/upload-cv/upload-cv';
import TopSearchPrimaryInput from '@/core/ui/components/jb-top-shared-bar/top-search-primary-input';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {useTranslations} from 'next-intl';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import {IconFileTextAi} from '@tabler/icons-react';
import JbLink from '@/core/ui/components/jb-link/jb-link';
import {JOBS_ROUTES} from '@jobs/_lib/constants/constants';
import {StepperWrapper} from '@jobs/[jobId]/applications/stepper-wrapper/stepper-wrapper';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {IJobApplications} from '@jobs/_lib/models/job-applications';
import {
	convertSearchParamsToQueryString,
	updateSearchParamsWithValidLimit
} from '@/core/utils/general';
import JbNoResultWrapper from '@/core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import JbScrollToTopWrapper from '@/core/ui/components/jb-scroll-to-top-wrapper/jb-scroll-to-top-wrapper';
import JobSortApplicants from '@jobs/_lib/components/job-sort-applicants/job-sort-applicants';
import ApplicantsFormWrapper from '@jobs/_lib/components/job-applications/applicants-form-wrapper';
import {getApplicationListActionSchema} from '@jobs/_lib/utils/application-list-action-schema';
import JbSelectAllAndCurrentPageButtonWrapper from '@core/ui/components/jb-select-all-and-current-page-button-wrapper/jb-select-all-and-current-page-button-wrapper';
import {getJobseekerIds} from '@jobs/_lib/utils/applications';
import {useJobs} from '@jobs/_lib/hooks/use-jobs';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';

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
	const suggestedCandidatesButtonSchema: IJbButton = {
		label: t('suggested_candidates'),
		fullWidth: true,
		variant: 'secondary_green',
		leftSection: <IconFileTextAi size={25} />,
		requiredPermissions: [
			USER_PERMISSIONS.VIEW_JOB_APPLICATIONS,
			USER_PERMISSIONS.VIEW_SUGGESTED_CANDIDATES
		],
		allowedUserTypes: [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]
	};
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading} = useJbFetch<IJobApplications>({
		url: JOBS_API_LINKS.JOB_APPLICATIONS_LIST + queryString
	});
	const applicationListActionSchema = getApplicationListActionSchema();
	const applicationsIds = getJobseekerIds({applications: data?.docs});
	const {isJobStatusDraft, loading} = useJobs({
		jobPostId: params?.['jobId'] as string
	});

	return (
		<JbScrollToTopWrapper>
			<Grid>
				<GridCol span={12}>
					<StepperWrapper></StepperWrapper>
				</GridCol>
				<GridCol span={{sm: 5, lg: 3}} pe={0}>
					<PrimaryFilterCardWrapper
						filterSchema={jobApplicationsPrimaryFilterSchema({t})}
						apiLink={JOBS_API_LINKS.JOB_APPLICATIONS_LIST}
						searchParams={searchParams}
					/>
				</GridCol>
				<GridCol span={{sm: 7, lg: 9}}>
					<ApplicantsFormWrapper>
						<Stack h="100%" gap="sm">
							<Grid m="sm" justify="space-between">
								<GridCol span={{base: 12, md: 5}} p={0}>
									<TopSearchPrimaryInput />
								</GridCol>
								<GridCol span={{base: 12, md: 'content'}} p={0}>
									<Flex
										justify="flex-end"
										direction={{base: 'column', sm: 'row'}}
										gap="sm"
									>
										<JbLink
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
											<JbButton
												schema={
													suggestedCandidatesButtonSchema
												}
											/>
										</JbLink>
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
								<JbSelectAllAndCurrentPageButtonWrapper
									actionsCard={applicationListActionSchema}
									pages={data?.pages}
									listIds={applicationsIds}
									page={data?.page}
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
								<JbNoResultWrapper />
							)}
						</Stack>
					</ApplicantsFormWrapper>
				</GridCol>
			</Grid>
		</JbScrollToTopWrapper>
	);
};

export default Applications;
