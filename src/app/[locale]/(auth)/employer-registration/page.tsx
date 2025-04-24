'use client';

import JbStepper from '@core/ui/components/jb-stepper/jb-stepper';
import {ReactNode, useEffect, useState} from 'react';
import {useTranslations} from 'next-intl';
import {Box, Container, Group, Title, Text} from '@mantine/core';
import EmployerRegistration from '@auth/_lib/components/complete-registration/employer-registration';
import {getEmployerCompleteRegistrationInputSchema} from '../_lib/utils/registration-input-schema';
import {getCompleteRegistrationSteps} from '@auth/_lib/utils/employer-complete-registration';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import {useSubmitCompleteRegistration} from '@auth/_lib/hooks/use-submit-complete-registration';
import {API_LINKS} from '@auth/_lib/constants/apis';
import useJbFetch from '@hooks/use-jb-fetch';
import JbBlockquoteMessage from '@/core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import {FieldValues} from 'react-hook-form';
import {useSWRConfig} from 'swr';
import useFileUpload from '@core/ui/components/jb-inputs/jb-file-input/hooks/use-file-upload';

export default function RegistrationForm(): ReactNode {
	const [activeStep, setActiveStep] = useState(0);
	const t = useTranslations('auth');
	const REGISTRATION_STEPS = getCompleteRegistrationSteps({t});
	const inputsSchema = getEmployerCompleteRegistrationInputSchema({t});
	const {
		error: SubmitError,
		clearError,
		loading,
		submitStep,
		redirectToCompletedRegistrationCheckPoint
	} = useSubmitCompleteRegistration();

	const {mutate} = useSWRConfig();

	const {data, error} = useJbFetch<IEmployer>({
		url: API_LINKS.GET_REGISTRATION_VALUE
	});

	useEffect(() => {
		if (data?.completed) {
			redirectToCompletedRegistrationCheckPoint();
		}
		if (data?.currentStep) {
			setActiveStep(Number(data.currentStep) - 1);
		}
	}, [data]);

	const showRegistrationForm = !!(
		activeStep < REGISTRATION_STEPS.length &&
		data &&
		!data.completed
	);

	const handleNextButton = async ({
		data
	}: {
		data: {
			step: string;
			generalInformation?: FieldValues;
			contactInformation?: FieldValues;
			visualInformation?: FieldValues;
		};
	}) => {
		const submitResponse = await submitStep({data});
		clearError();
		if (submitResponse && !SubmitError) {
			setActiveStep((prevStep) => prevStep + 1);
			mutate(API_LINKS.GET_REGISTRATION_VALUE);
		}
		if (submitResponse?.completed) {
			redirectToCompletedRegistrationCheckPoint();
		}
	};

	const handleBackButton = () => {
		setActiveStep((prevStep) => prevStep - 1);
		clearError();
	};

	const {onFileUploadEnd, isUploading, onFileUploadStart} = useFileUpload();

	const submitButtonSchema: IJbButton = {
		label:
			activeStep === REGISTRATION_STEPS.length - 1
				? t('finish')
				: t('next'),
		fullWidth: true,
		loading,
		disabled: loading || isUploading,
		type: 'submit'
	};

	const backButtonSchema: IJbButton = {
		label: t('back'),
		fullWidth: true,
		disabled: loading,
		variant: 'default'
	};

	return (
		<Container size="md" mih="100dvh" mt="xl" w="100%">
			{error && (
				<Box mb="lg">
					<JbBlockquoteMessage>
						<Text c="danger.5">{error.message}</Text>
					</JbBlockquoteMessage>
				</Box>
			)}
			{SubmitError?.message && (
				<Box mb="lg">
					<JbBlockquoteMessage>
						<Text c="danger.5">{SubmitError.message}</Text>
					</JbBlockquoteMessage>
				</Box>
			)}
			{showRegistrationForm && (
				<Group grow wrap="wrap" align="baseline">
					<Title order={5}>{inputsSchema[activeStep]?.title}</Title>
					<JbStepper
						size="md"
						steps={REGISTRATION_STEPS}
						active={activeStep}
					/>
				</Group>
			)}
			{inputsSchema.map(
				(inputSchema, index) =>
					activeStep === index && (
						<EmployerRegistration
							key={index}
							showRegistrationForm={showRegistrationForm}
							userData={data}
							activeStep={activeStep}
							inputsSchema={inputSchema.fields}
							submitButtonSchema={submitButtonSchema}
							backButtonSchema={backButtonSchema}
							backButtonClicked={handleBackButton}
							nextButtonClicked={(data) => handleNextButton(data)}
							shouldShowBackButton={activeStep > 0}
							onFileUploadStart={onFileUploadStart}
							onFileUploadEnd={onFileUploadEnd}
						/>
					)
			)}
		</Container>
	);
}
