'use client';

import React from 'react';
import {Grid, GridCol, Stack} from '@mantine/core';
import ApplicationHiringProcessLoading from './loading';
import JbStepperTabs from '@/core/ui/components/jb-stepper-tabs/jb-stepper-tabs';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import useHiringProcessStagesStepper from '@jobs/_lib/components/hiring-process/hooks/use-hiring-process-stages-stepper';
import MiniCvApplicationsCardWrapper from '@users/_lib/components/mini-cv-card/mini-cv-applications-card-wrapper/mini-cv-applications-card-wrapper';
import CandidateHiringProcessManagementPanel from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/candidate-hiring-process-management-panel';
import JbBack from '@/core/ui/components/jb-back/jb-back';
import {useTranslations} from 'next-intl';
import {JOBS_ROUTES} from '@jobs/_lib/constants/constants';

const ApplicationHiringProcess = (): React.ReactNode => {
	const {
		jobPostId,
		stagesClone,
		currentStage,
		activeTab,
		formatInternalStagesStepperList,
		setActiveTab
	} = useInternalStages();

	const t = useTranslations('hiring_process');
	const tabsList = formatInternalStagesStepperList({stagesClone});
	const activeStepId = activeTab?._id || currentStage?.stage?._id || '';

	const {getAllowedStagesToView} = useHiringProcessStagesStepper({
		tabsList,
		activeStep: currentStage?.stage?._id || '',
		currentStage: currentStage
	});

	if (!currentStage?.stage?._id) {
		return <ApplicationHiringProcessLoading />;
	}

	return (
		<Stack gap="lg">
			<JbBack
				title={t('application_details')}
				route={JOBS_ROUTES.APPLICATIONS(jobPostId || '')}
			/>
			<Grid>
				<GridCol span={{xs: 5, lg: 3.5}} pe={0}>
					<MiniCvApplicationsCardWrapper />
				</GridCol>
				<GridCol span={{xs: 7, lg: 8.5}}>
					<Stack h="100%">
						<JbStepperTabs
							activeStep={activeStepId}
							tabsList={getAllowedStagesToView}
							showCount={false}
							size="md"
							onClick={({index}) => {
								setActiveTab(getAllowedStagesToView[index]);
							}}
						/>
						<CandidateHiringProcessManagementPanel
							activeTab={activeTab}
						/>
					</Stack>
				</GridCol>
			</Grid>
		</Stack>
	);
};

export default ApplicationHiringProcess;
