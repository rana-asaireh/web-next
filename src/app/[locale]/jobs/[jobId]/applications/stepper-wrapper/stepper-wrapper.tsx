'use client';

import React, {useEffect, useState} from 'react';
import {useJobs} from '@jobs/_lib/hooks/use-jobs';
import {useParams, usePathname, useSearchParams} from 'next/navigation';
import {useRouter} from 'next/navigation';
import {formatOuterStagesStepperList} from '@jobs/[jobId]/applications/stepper-wrapper/utils/stepper-wrapper';
import {useLocale, useTranslations} from 'next-intl';
import {Stack} from '@mantine/core';
import {ALL_APPLICATIONS_STAGE_NAME} from '@jobs/_lib/constants/constants';
import {getAllApplicationsStage} from '@jobs/_lib/utils/applications';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IJobApplications} from '@jobs/_lib/models/job-applications';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {KbStepperTabs} from '@bloovo/web-core/ui';
import {updateQueryString} from '@bloovo/web-core/utils';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';
import {JOBS_ROUTES} from '@jobs/_lib/constants/routes.constants';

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
	const {userFullData: userData} = useCurrentUserContext();
	const {settings: websiteSettings} = useWebsiteSettings();

	const [stage, setStage] = useState<string | null>(null);
	const lang = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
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
	const {data: applicationsDocs} = useKbFetch<IJobApplications>({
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
					<KbBack route={JOBS_ROUTES.JOBS({t, user: userData, websiteSettings})} />
					<KbStepperTabs
						tabsList={[
							{
								...getAllApplicationsStage({t}),
								count: applicationsDocs?.total ?? 0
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
