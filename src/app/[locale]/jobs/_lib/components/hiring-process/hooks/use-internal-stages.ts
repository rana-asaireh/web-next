import {Dispatch, SetStateAction, useEffect, useState} from 'react';
import {IStage, IStageClone} from '@jobs/_lib/models/stages.interface';
import {useApplications} from '@jobs/_lib/hooks/use-applications';
import {useJobs} from '@jobs/_lib/hooks/use-jobs';
import {useApplicants} from '@jobs/_lib/hooks/use-applicants';
import {IApplicant} from '@jobs/_lib/models/applicant.interface';
import {IJobDoc} from '@jobs/_lib/models/job-doc';
import {useParams} from 'next/navigation';
import {IJbStepperTab} from '@core/ui/components/jb-stepper/models/stepper-tab.interface';
import {useLocale} from 'next-intl';
import {LANGUAGES} from '@core/models/core.type';
import {IJobApplication} from '@jobs/_lib/models/job-applications';

export const useInternalStages = (): {
	jobPostId: string | null;
	currentStage: IStage | undefined;
	activeTab: IJbStepperTab | undefined;
	stagesClone: IStageClone[] | undefined;
	jobPost: IJobDoc | null;
	applicant: IApplicant | null;
	loading: boolean;
	applicationId?: string | string[];
	applicationData?: IJobApplication | null;
	error: string | null;
	currentActiveStageLabel: string;
	isJobseekerDeleted: boolean;
	setCurrentStage: Dispatch<SetStateAction<IStage | undefined>>;
	setActiveTab: Dispatch<SetStateAction<IJbStepperTab | undefined>>;
	formatInternalStagesStepperList: (args: {
		stagesClone?: IStageClone[];
	}) => IJbStepperTab[];
} => {
	const [currentStage, setCurrentStage] = useState<IStage | undefined>(
		undefined
	);
	const [activeTab, setActiveTab] = useState<IJbStepperTab | undefined>(
		undefined
	);
	const [stagesClone, setStagesClone] = useState<IStageClone[] | undefined>(
		undefined
	);
	const [currentActiveStageLabel, setCurrentActiveStageLabel] =
		useState<string>('');
	const [jobPost, setJobPost] = useState<IJobDoc | null>(null);
	const [applicant, setApplicant] = useState<IApplicant | null>(null);
	const params = useParams();
	const applicationId = params?.['application-id'];
	const lang = useLocale().toUpperCase() as LANGUAGES;

	const formatInternalStagesStepperList = ({
		stagesClone
	}: {
		stagesClone?: IStageClone[];
	}): IJbStepperTab[] => {
		return (
			stagesClone?.map(({_id, translations, name, action}) => ({
				_id,
				label: translations?.[lang]?.name || name,
				action: action?.name || name?.toLowerCase()
			})) || []
		);
	};

	const getActiveTabToPreview = ({tabsList}: {tabsList: IJbStepperTab[]}) => {
		return tabsList.find((tab) => tab._id === currentStage?.stage?._id);
	};

	const getCurrentActiveStageLabel = ({
		currentStage,
		activeTab
	}: {
		currentStage: IStage | undefined;
		activeTab?: IJbStepperTab;
	}): string => {
		const currentStageObject = currentStage?.stage;
		const currentStageObjectLabel = activeTab?._id
			? activeTab?.label
			: currentStageObject?.translations?.[lang]?.name ||
				currentStageObject?.name ||
				'';

		return currentStageObjectLabel;
	};
	const {
		applicationData,
		loading: applicationLoading,
		error: applicationError,
		setApplicationId
	} = useApplications();
	const {
		jobPostData,
		loading: jobLoading,
		error: jobError
	} = useJobs({jobPostId: applicationData?.jobPost});
	const {
		applicantData,
		loading: applicantLoading,
		error: applicantError,
		setApplicantId
	} = useApplicants();

	const jobseeker = applicationData?.jobseeker;
	const isJobseekerDeleted = !!jobseeker?.deleted;
	useEffect(() => {
		if (applicationId) {
			setApplicationId(applicationId as string);
		}
	}, [applicationId]);

	useEffect(() => {
		if (applicationData?.jobPost) {
			setCurrentStage(applicationData.currentStage);
		}
		if (jobseeker && !isJobseekerDeleted) {
			const jobseekerId = jobseeker?._id;
			setApplicantId(jobseekerId);
		}
	}, [applicationData]);

	useEffect(() => {
		if (jobPostData?.stagesClone) {
			setStagesClone(jobPostData.stagesClone);
		}
		setJobPost(jobPostData);
	}, [jobPostData]);

	useEffect(() => {
		if (applicantData) {
			setApplicant(applicantData);
		}
	}, [applicantData]);

	useEffect(() => {
		if (currentStage && stagesClone) {
			const tabsList = formatInternalStagesStepperList({stagesClone});
			const activeTab = getActiveTabToPreview({tabsList});
			setActiveTab(activeTab);
			setCurrentActiveStageLabel(
				getCurrentActiveStageLabel({currentStage, activeTab})
			);
		}
	}, [currentStage, stagesClone]);

	return {
		jobPostId: applicationData?.jobPost || null,
		currentStage,
		activeTab,
		currentActiveStageLabel,
		setActiveTab,
		stagesClone,
		jobPost,
		applicant,
		applicationId,
		applicationData,
		loading: applicationLoading || jobLoading || applicantLoading,
		error: applicationError || jobError || applicantError || null,
		isJobseekerDeleted,
		setCurrentStage,
		formatInternalStagesStepperList
	};
};
