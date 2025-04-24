'use client';

import {useEffect} from 'react';
import {Divider, Stack, Title, Card, Box, Text} from '@mantine/core';
import InterviewDurationBar from './interview-duration-bar/interview-duration-bar';
import InterviewFixedTypeForm from './interview-type-bar/interview-fixed-type-form';
import InterviewChannels from './interview-channels/interview-channels';
import InterviewPlatform from './interview-platform/interview-platform';
import InterviewCalendarTypeForm from './interview-type-bar/interview-calendar-type-form';
import InterviewLink from './interview-link/interview-link';
import InterviewDetailsList from './interview-details/interview-details-list';
import InterviewDetails from './interview-details/interview-details';
import InterviewCustomDuration from './interview-custom-duration/interview-custom-duration';
import {useForm, FormProvider} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {useTranslations} from 'next-intl';
import {useInterviewHistory} from './hooks/use-interview-history';
import {useSubmitInterview} from './hooks/use-submit-interview';
import useInterview from './hooks/use-interview';
import {IInterviewFormData} from '@jobs/_lib/models/hiring-process/interview.interface';
import {createZodSchemaForVisibleFields} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {getInterviewChannelsSchema} from '@jobs/_lib/utils/hiring-process/schemas/interview-channels-schema';
import {getInterviewFixedTypeSchema} from '@jobs/_lib/utils/hiring-process/schemas/interview-fixed-type-schema';
import {getInterviewCalendarTypeSchema} from '@jobs/_lib/utils/hiring-process/schemas/interview-calendar-type-schema';
import {getInterviewLinkSchema} from '@jobs/_lib/utils/hiring-process/schemas/interview-link-schema';
import {getInterviewPlatformsSchema} from '@jobs/_lib/utils/hiring-process/schemas/interview-platform-schema';
import {getInterviewCustomDurationSchema} from '@jobs/_lib/utils/hiring-process/schemas/interview-custom-duration-schema';
import InterviewFaceToFaceForm from './interview-channels/interview-face-to-face-form';
import {InterviewType} from '@jobs/_lib/models/hiring-process/interview.type';
import {
	getInterviewLocationMapValueSchema,
	getInterviewLocationTypeSchema,
	getLocationEmployerListSchema
} from '@jobs/_lib/utils/hiring-process/schemas/interview-face-to-face-channel-schema';
import {useInterviewBehaviorManagement} from './hooks/use-interview-behavior-management';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import {handleFormErrors} from '@core/error/error';
import {revalidateProcessLogs} from '@jobs/_lib/utils/hiring-process/offer';
import {revalidateInterviewHistory} from '@jobs/_lib/utils/hiring-process/interview';
import InterviewPrimaryActions from '@jobs/_lib/components/hiring-process/interview/interview-primary-actions/interview-primary-actions';
import JbBlockquoteMessage from '@/core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {IJbStepperTab} from '@/core/ui/components/jb-stepper/models/stepper-tab.interface';
import {INTERVIEW_LOCATIONS_TYPES} from '@jobs/_lib/constants/hiring-process';
import JbScrollToTopWrapper from '@/core/ui/components/jb-scroll-to-top-wrapper/jb-scroll-to-top-wrapper';

const InterviewStage = ({
	viewOnlyStage,
	activeTab
}: {
	viewOnlyStage?: boolean;
	activeTab: IJbStepperTab;
}): React.ReactNode => {
	const {currentStage, isJobseekerDeleted} = useInternalStages();
	const t = useTranslations('hiring_process');
	const {
		applicationId,
		interviewCreatedResponse,
		error,
		loading: submitInterviewLoading,
		resetErrors,
		scheduleInterview,
		setInterviewCreatedResponse
	} = useSubmitInterview();

	const {interviewHistory, hasActiveInterview, reFetchInterviewHistory} =
		useInterviewHistory({
			currentStage,
			activeTab,
			setInterviewCreatedResponse
		});

	const {
		showHistoryList,
		rescheduleMode,
		handleShowHistory,
		handleCancel,
		handleInterviewRescheduleRequest,
		setRescheduleMode
	} = useInterviewBehaviorManagement();

	const {
		interviewType,
		interviewDuration,
		setInterviewDuration,
		interviewChannel,
		setInterviewChannel,
		visibleFields,
		setInterviewLocationMode
	} = useInterview();

	const interviewCustomDurationSchema = getInterviewCustomDurationSchema({t});

	const interviewHiringProcessSchema = [
		...getInterviewChannelsSchema({t}),
		getLocationEmployerListSchema({t}),
		...getInterviewFixedTypeSchema({t}),
		...getInterviewCalendarTypeSchema({t}),
		...getInterviewLinkSchema({t}),
		...getInterviewPlatformsSchema({t}),
		...interviewCustomDurationSchema,
		getInterviewLocationTypeSchema({t}),
		getInterviewLocationMapValueSchema({t})
	];

	// Automatically refetch interview history when a new interview is created
	useEffect(() => {
		if (interviewCreatedResponse) {
			reFetchInterviewHistory();
			setInterviewCreatedResponse(null);
			setRescheduleMode(false);
			methods.reset();
		}
	}, [interviewCreatedResponse]);

	const methods = useForm<IInterviewFormData>({
		resolver: zodResolver(
			createZodSchemaForVisibleFields({
				inputSchema: interviewHiringProcessSchema,
				visibleFields, // Dynamically apply validations only on visible fields
				validateDependencyFields: true
			})
		),
		defaultValues: {
			interviewType: 'online',
			address_type: INTERVIEW_LOCATIONS_TYPES.DROPDOWN,
			timeZone: '',
			time: undefined,
			interview_time: ''
		},
		disabled: viewOnlyStage || isJobseekerDeleted
	});

	const addressTypeValue = methods.watch('address_type');

	const submit = (data: IInterviewFormData): void => {
		scheduleInterview({
			data: {
				...data,
				address_type: addressTypeValue,
				interview_type: interviewType.type as InterviewType,
				interview_duration:
					interviewDuration.duration || data.interview_custom_duration
			},
			interviewType: interviewType.type as InterviewType
		}).then((rescheduleModeStatues: boolean | null) => {
			setRescheduleMode(
				!!rescheduleModeStatues && !!interviewHistory?.length
			);

			revalidateProcessLogs({applicationId: applicationId as string});
			revalidateInterviewHistory({
				applicationId: applicationId as string,
				currentStageId: currentStage?._id as string
			});
		});
	};

	const mapLocationAddress = methods.watch('map_location_text');
	const handleCancelAction = () => {
		resetErrors();
		methods.reset();
		handleCancel();
	};
	const primaryActionComponent = (
		<InterviewPrimaryActions
			handleShowHistory={() => handleShowHistory()}
			handleCancel={handleCancelAction}
			handleInterviewRescheduleRequest={() =>
				handleInterviewRescheduleRequest()
			}
			interviewHistory={interviewHistory}
			showHistoryList={showHistoryList}
			rescheduleMode={rescheduleMode}
			disabled={viewOnlyStage || isJobseekerDeleted}
			submitLoading={submitInterviewLoading}
		/>
	);
	const showInterviewDetails =
		hasActiveInterview &&
		!rescheduleMode &&
		interviewHistory?.length &&
		!showHistoryList;

	return (
		<JbScrollToTopWrapper
			dependencyKeys={[showHistoryList, !!rescheduleMode]}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(submit, handleFormErrors)}>
					<Stack gap="lg">
						{!!showHistoryList && interviewHistory?.length && (
							<InterviewDetailsList
								interviewHistory={interviewHistory}
								PrimaryActionComponent={primaryActionComponent}
							/>
						)}

						{(!hasActiveInterview || rescheduleMode) && (
							<Card p="lg">
								<Stack>
									{!rescheduleMode && (
										<>
											<Title fz="md">
												{t('interviewers_details')}
											</Title>
											<Divider />
										</>
									)}
									<InterviewDurationBar
										interviewDuration={
											interviewDuration.duration
										}
										setInterviewDuration={
											setInterviewDuration
										}
										disabled={
											viewOnlyStage || isJobseekerDeleted
										}
									/>
									{!interviewDuration.duration && (
										<InterviewCustomDuration
											interviewCustomDurationSchema={
												interviewCustomDurationSchema
											}
										/>
									)}
									<Divider />
									{/* <InterviewTypeBar
										interviewType={interviewType.type}
										setInterviewType={setInterviewType}
										disabled={viewOnlyStage||isJobseekerDeleted}
									/> 
									<Divider />
									
									*/}

									<Title fz="md">{t('date_time')}</Title>
									{interviewType.type === 'fixed' ? (
										<InterviewFixedTypeForm />
									) : (
										<InterviewCalendarTypeForm />
									)}
									<Divider />
									<InterviewChannels
										setInterviewChannel={
											setInterviewChannel
										}
									/>
									{interviewChannel.channel === 'online' ? (
										<>
											<InterviewPlatform
												disabled={
													viewOnlyStage ||
													isJobseekerDeleted
												}
											/>
											<Divider />
											<InterviewLink />
										</>
									) : (
										<InterviewFaceToFaceForm
											addressType={addressTypeValue}
											mapLocationAddress={
												mapLocationAddress
											}
											setInterviewLocationMode={
												setInterviewLocationMode
											}
										/>
									)}
									{!viewOnlyStage &&
										!isJobseekerDeleted &&
										!interviewHistory?.length && (
										<Divider mx="-lg" />
									)}
									{error?.message && (
										<Box>
											<JbBlockquoteMessage>
												<Text
													c={
														LAYOUT_COLORS.DANGER_COLOR
													}
												>
													{error?.message}
												</Text>
											</JbBlockquoteMessage>
										</Box>
									)}
									{primaryActionComponent}
								</Stack>
							</Card>
						)}

						{showInterviewDetails && (
							<Card p="lg">
								<Title fz="md" mb="md">
									{t('interviewers_details')}
								</Title>
								<InterviewDetails
									interview={interviewHistory?.[0]}
								/>
								<Stack mt="md">
									{!isJobseekerDeleted && (
										<Divider mx="-lg" />
									)}
									{primaryActionComponent}
								</Stack>
							</Card>
						)}
					</Stack>
				</form>
			</FormProvider>
		</JbScrollToTopWrapper>
	);
};

export default InterviewStage;
