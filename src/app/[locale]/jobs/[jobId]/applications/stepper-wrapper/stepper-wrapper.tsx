'use client';

import JbStepperTabs from '@/core/ui/components/jb-stepper-tabs/jb-stepper-tabs';
import React, {useEffect, useState} from 'react';
import {useJobs} from '@jobs/_lib/hooks/use-jobs';
import {useParams, usePathname, useSearchParams} from 'next/navigation';
import {useRouter} from 'next/navigation';
import {updateQueryString} from '@/core/utils/general';
import {formatOuterStagesStepperList} from '@jobs/[jobId]/applications/stepper-wrapper/utils/stepper-wrapper';
import {LANGUAGES} from '@core/models/core.type';
import {useLocale, useTranslations} from 'next-intl';
import JbBack from '@/core/ui/components/jb-back/jb-back';
import {Stack} from '@mantine/core';
import {
	ALL_APPLICATIONS_STAGE_NAME,
	JOBS_ROUTES
} from '@jobs/_lib/constants/constants';
import {getAllApplicationsStage} from '@jobs/_lib/utils/applications';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {IJobApplications} from '@jobs/_lib/models/job-applications';
import {useCurrentUser} from '@core/context/current-user-provider';

export const StepperWrapper = (): React.ReactNode => {
	const t = useTranslations('jobs');
	const pathname = usePathname();
	const params = useParams();
	const router = useRouter();
	const queryParam = useSearchParams();
	const {jobPostData} = useJobs({
		jobPostId: params?.['jobId'] as string
	});
	const jobPostId = jobPostData?._id;
	const {user: userData} = useCurrentUser();

	const [stage, setStage] = useState<string | null>(null);
	const lang = useLocale().toUpperCase() as LANGUAGES;
	const updateOnStepperClick = ({stageId}: {stageId?: string}) => {
		updateQueryString({
			data:
				stageId === ALL_APPLICATIONS_STAGE_NAME
					? {}
					: {
						stage: stageId
					},
			pathname,
			router
		});
	};
	const {data: applicationsDocs} = useJbFetch<IJobApplications>({
		url: `${JOBS_API_LINKS.JOB_APPLICATIONS_LIST}?jobPost=${jobPostId}`,
		shouldHitApi: !!jobPostId
	});

	useEffect(() => {
		const stageId = queryParam.get('stage');
		setStage(stageId ?? ALL_APPLICATIONS_STAGE_NAME);
	}, [queryParam]);

	return (
		<>
			{jobPostData && (
				<Stack>
					<JbBack
						title={jobPostData?.jobInformation?.jobTitle}
						route={JOBS_ROUTES.JOBS_LIST(userData?.type)}
					/>
					<JbStepperTabs
						tabsList={[
							{
								...getAllApplicationsStage({t}),
								count: applicationsDocs?.docs?.length ?? 0
							},
							...formatOuterStagesStepperList({
								stagesClone: jobPostData?.stagesClone,
								lang
							})
						]}
						activeStep={stage as string}
						onClick={({stageId}) => {
							updateOnStepperClick({stageId});
						}}
						size="lg"
					/>
				</Stack>
			)}
		</>
	);
};
