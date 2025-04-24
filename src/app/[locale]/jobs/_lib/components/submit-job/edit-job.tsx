'use client';

import useJbFetch from '@/core/hooks/use-jb-fetch';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import JbError from '@/core/ui/components/jb-error/jb-error';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {prepareFormData} from '@/core/utils/other/form';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {zodResolver} from '@hookform/resolvers/zod';
import {Anchor, Box, Card, Flex, Grid, GridCol, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {useRouter} from 'next/navigation';
import React, {useEffect, useState} from 'react';
import {FieldValues, FormProvider, useForm} from 'react-hook-form';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {JOB_STATUS} from '@jobs/_lib/constants/constants';
import {IJobSubmitResponse} from '@jobs/_lib/models/job-submit.type';
import {redirectToJobListPage} from '@jobs/_lib/utils/job-submit';
import {useEditJob} from './hooks/use-edit-job';
import classes from './style/submit-job.module.css';
import {notifications} from '@mantine/notifications';
import {NOTIFICATION} from '@/core/utils/notifications';
import {
	dataValueMapper,
	getIsUnsavedChanges,
	getMainActionButtonsStatus,
	getPublishJobLabel
} from './utils/submit-job-utils';
import {useWindowScroll} from '@mantine/hooks';
import JobsAwaitChangesMessage from '@jobs/_lib/components/jobs-await-changes-message/jobs-await-changes-message';
import {handleFormErrors} from '@core/error/error';
import JbModal from '@core/ui/components/jb-modal/jb-modal';
import useClearChange from '@jobs/_lib/components/submit-job/hooks/use-clear-change';
import {LOOKUP_TYPES} from '@core/ui/components/jb-inputs/jb-lookup/constants/constants';
import {LANGUAGES} from '@core/models/core.type';
import JobSubmitForm from '@jobs/_lib/components/submit-job/job-submit-form/job-submit-form';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';
import {getNameTranslation} from '@/core/utils/general';
import {UserType} from '@users/_lib/models/user.type';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';
import {
	getBenefitsSchema,
	getDescriptionSchema,
	getJobRequirementsSchema,
	getJobSkillsSchema,
	getJobSubmitSchemaValidationSchema,
	getSummarySchema
} from '@jobs/_lib/schemas/job-submit-schema/job-submit-schema';
import {
	getJobAdditionalInformationSchema,
	getJobInformationSchema
} from '@jobs/_lib/schemas/job-submit-schema/job-submit-information-schema';

const EditJob: React.FC<{params: {[key: string]: string}}> = ({params}) => {
	const t = useTranslations('jobs');
	const {
		data: formData,
		error,
		loading,
		unsavedChangesData,
		ignoredValidation,
		preserveValidations,
		handleEditJob,
		handleDraftJob,
		toggleSelectedDataToView,
		selectedDataToView,
		setValidationBasedOnDirtyValue
	} = useEditJob({params});
	const {
		setOpenClearChangesModal,
		openClearChangesModal,
		modalSchema,
		submitClearChanges
	} = useClearChange();
	const [, scrollTo] = useWindowScroll();
	const router = useRouter();
	const jobInformationSchema = getJobInformationSchema({t});
	const jobAdditionalInformationSchema = getJobAdditionalInformationSchema({
		t
	});
	const summarySchema = getSummarySchema({t});
	const descriptionSchema = getDescriptionSchema({t});
	const jobRequirementsSchema = getJobRequirementsSchema({t});
	const allSchemas = [
		jobInformationSchema,
		jobAdditionalInformationSchema,
		summarySchema,
		descriptionSchema,
		jobRequirementsSchema,
		getBenefitsSchema({t})
	];
	const zodSchema = getJobSubmitSchemaValidationSchema({schemas: allSchemas});
	zodSchema.push(getJobSkillsSchema({t}));
	const [submitType, setSubmitType] = useState<'draft' | 'submit'>('submit');
	const locale = useLocale().toUpperCase() as LANGUAGES;
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const canClearChanges =
		hasPermission({requiredPermissions: [USER_PERMISSIONS.EDIT_JOBS]}) ||
		isAllowedUserTypeToPerformAction({
			userTypes: [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]
		});
	const methods = useForm({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: zodSchema,
				validateDependencyFields: true,
				ignoredValidationRules: ignoredValidation,
				fieldsToPreserveValidation: preserveValidations
			})
		)
	});

	const [startDate, expiryDate, joiningDate] = methods.watch([
		'jobInformation.startDate',
		'jobInformation.expiryDate',
		'jobInformation.joiningDate'
	]);

	const clearJobTemplateIfNotFound = (
		cloneDataToView: IJobSubmitResponse
	) => {
		if (!cloneDataToView.jobTemplate) {
			cloneDataToView.jobTemplate = undefined;
		}
	};

	const isUnsavedChanges = getIsUnsavedChanges({formData});
	useEffect(() => {
		const dataToView = dataValueMapper({
			selectedDataToView,
			publishedData: formData?.data,
			draftData: unsavedChangesData
		});
		if (dataToView) {
			const cloneDataToView = JSON.parse(JSON.stringify(dataToView));
			prepareFormData(
				cloneDataToView,
				locale,
				LOOKUP_TYPES.JOB_POST as UserType
			);
			clearJobTemplateIfNotFound(cloneDataToView);
			methods.reset(cloneDataToView);
		}
	}, [selectedDataToView, formData, unsavedChangesData]);

	const {data} = useJbFetch<ITranslatedEntity[]>({
		url: JOBS_API_LINKS.JOB_STATUS
	});
	// Match business request to disable main action buttons when the job is published and the form data is not changed.
	const isMainActionButtonsDisabled = getMainActionButtonsStatus({
		dirtyFields: methods.formState.dirtyFields,
		jobStatus: getNameTranslation({
			field: formData?.data?.jobStatus,
			locale: 'EN'
		}),
		dataToView: selectedDataToView
	});

	const handleJobSubmit = async (fieldData: FieldValues) => {
		if (!fieldData.jobTemplate) {
			fieldData.jobTemplate = null;
		}
		if (submitType === 'submit') {
			handleEditJob({
				data: fieldData,
				jobStatus: data,
				statusName: JOB_STATUS.PUBLISHED,
				router,
				jobPostId: dataValueMapper({
					selectedDataToView,
					publishedData: params?.jobId,
					draftData: unsavedChangesData?._id ?? ''
				})
			});
		} else {
			handleDraftJob({
				data: fieldData,
				router,
				jobStatus: data,
				statusName: JOB_STATUS.DRAFT,
				jobPostId: unsavedChangesData?._id ?? params?.jobId
			});
		}
	};

	useEffect(() => {
		if (isUnsavedChanges) {
			const title = dataValueMapper({
				selectedDataToView,
				publishedData: t('original_data_display'),
				draftData: t('changed_data_display')
			});
			const message = dataValueMapper({
				selectedDataToView,
				publishedData: t(
					'the_original_data_for_the_published_job_is_displayed_in_the_fields'
				),
				draftData: t(
					'the_changed_data_for_the_published_job_is_displayed_in_the_fields'
				)
			});
			notifications.clean();
			notifications.show(NOTIFICATION.DEFAULT({message, title, t}));
			scrollTo({y: 0});
		}
	}, [selectedDataToView]);

	const isStartDateDirty = methods?.getFieldState(
		'jobInformation.startDate'
	).isDirty;

	useEffect(() => {
		setValidationBasedOnDirtyValue({
			additionalIgnored: ignoredValidation,
			isStartDateDirty,
			submitType,

			startDate
		});
	}, [startDate, expiryDate, joiningDate, submitType]);

	return (
		<FormProvider {...methods}>
			<form
				onSubmit={methods.handleSubmit(
					handleJobSubmit,
					handleFormErrors
				)}
			>
				<JobSubmitForm />
				<Card className="radius-top-0">
					{error?.message && (
						<JbError>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error?.message}
							</Text>
						</JbError>
					)}
					<Grid justify="end" align="center" mt="lg">
						{isUnsavedChanges && (
							<GridCol span={{xl: 'auto'}} me={{xl: 'md'}}>
								<Box
									px="md"
									py="sm"
									bg={LAYOUT_COLORS.LIGHT_COLOR_INFO_BG}
									className={classes.infoBox}
									c={LAYOUT_COLORS.INFO_HEADING}
								>
									<Flex
										align="center"
										gap="xs"
										fw="normal"
										wrap={'wrap'}
									>
										<JobsAwaitChangesMessage
											updatedAt={formData?.data.updatedAt}
										></JobsAwaitChangesMessage>
										<Flex align="center">
											<Anchor
												underline="always"
												ms="xs"
												component="button"
												type="button"
												disabled={loading}
												onClick={() => {
													notifications.show(
														NOTIFICATION.LOADING({
															message: 'loading',
															t
														})
													);
													toggleSelectedDataToView();
												}}
											>
												{dataValueMapper({
													selectedDataToView,
													publishedData:
														t('view_changes'),

													draftData:
														t('view_original')
												})}
											</Anchor>
											<hr
												className={classes.clearChanges}
											/>

											{canClearChanges && (
												<Anchor
													underline="always"
													component="button"
													type="button"
													disabled={loading}
													c={
														LAYOUT_COLORS.DANGER_COLOR
													}
													onClick={() =>
														setOpenClearChangesModal(
															true
														)
													}
												>
													{t('clear_changes')}
												</Anchor>
											)}
										</Flex>
									</Flex>
								</Box>
							</GridCol>
						)}
						<GridCol span={{lg: 3, xl: 2}}>
							<JbButton
								schema={{
									label: t('cancel'),
									fullWidth: true,
									disabled: loading,
									variant: 'default'
								}}
								onClick={() => redirectToJobListPage({router})}
							></JbButton>
						</GridCol>
						<GridCol span={{lg: 3, xl: 2}}>
							<JbButton
								schema={{
									label: t('save_as_a_draft'),
									fullWidth: true,
									disabled:
										loading || isMainActionButtonsDisabled,
									type: 'submit',
									variant: 'default'
								}}
								onClick={() => {
									setValidationBasedOnDirtyValue({
										additionalIgnored: ['required'],
										isStartDateDirty,
										submitType: 'draft',
										startDate
									});
									setSubmitType('draft');
								}}
							></JbButton>
						</GridCol>
						<GridCol
							span={{
								lg: 3,
								xl:
									isMainActionButtonsDisabled ||
									getNameTranslation({
										field: formData?.data?.jobStatus,
										locale: 'EN'
									}) === JOB_STATUS.DRAFT
										? 2
										: 3
							}}
						>
							<JbButton
								schema={{
									label: getPublishJobLabel({
										isMainActionButtonsDisabled,
										jobStatus: getNameTranslation({
											field: formData?.data?.jobStatus,
											locale: 'EN'
										}),
										t
									}),
									type: 'submit',
									disabled:
										loading || isMainActionButtonsDisabled,
									fullWidth: true
								}}
								onClick={() => {
									setValidationBasedOnDirtyValue({
										isStartDateDirty,
										startDate
									});
									setSubmitType('submit');
								}}
							></JbButton>
						</GridCol>
					</Grid>
				</Card>
			</form>
			<JbModal
				modalSchema={modalSchema}
				opened={openClearChangesModal}
				setOpened={setOpenClearChangesModal}
				onSubmitClick={async () => {
					await submitClearChanges({jobPostId: params?.jobId});
					setOpenClearChangesModal(false);
					toggleSelectedDataToView('Published');
				}}
			>
				<Text>
					{t('are_you_sure_you_want_to_clear_the_changes_made')}
				</Text>
			</JbModal>
		</FormProvider>
	);
};

export default EditJob;
