'use client';

import React from 'react';
import {Grid, GridCol, Stack} from '@mantine/core';
import ApplicationHiringProcessLoading from './loading';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import useHiringProcessStagesStepper from '@jobs/_lib/components/hiring-process/hooks/use-hiring-process-stages-stepper';
import MiniCvApplicationsCardWrapper from '@users/_lib/components/mini-cv-card/mini-cv-applications-card-wrapper/mini-cv-applications-card-wrapper';
import CandidateHiringProcessManagementPanel from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/candidate-hiring-process-management-panel';
import {useTranslations} from 'next-intl';
import {JOBS_ROUTES} from '@jobs/_lib/constants/constants';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';
import {KbStepperTabs} from '@bloovo/web-core/ui';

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
			<KbBack
				title={t('application_details')}
				route={JOBS_ROUTES.APPLICATIONS(jobPostId || '')}
			/>
			<Grid>
				<GridCol span={{xs: 5, lg: 3.5}} pe={0}>
					<MiniCvApplicationsCardWrapper />
				</GridCol>
				<GridCol span={{xs: 7, lg: 8.5}}>
					<Stack h="100%">
						<KbStepperTabs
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
