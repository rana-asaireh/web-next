'use client';

import {ReactNode, useEffect, useState} from 'react';
import {useTranslations} from 'next-intl';
import {Box, Container, Group, Title, Text} from '@mantine/core';
import EmployerRegistration from '@auth/_lib/components/complete-registration/employer-registration';
import {getEmployerCompleteRegistrationInputSchema} from '../_lib/utils/registration-input-schema';
import {getCompleteRegistrationSteps} from '@auth/_lib/utils/employer-complete-registration';
import {useSubmitCompleteRegistration} from '@auth/_lib/hooks/use-submit-complete-registration';
import {API_LINKS} from '@auth/_lib/constants/apis';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import {FieldValues} from 'react-hook-form';
import {useSWRConfig} from 'swr';
import {IKbButton, KbBlockquoteMessage, KbStepper} from '@bloovo/web-core/ui';
import {useFileUpload} from '@bloovo/web-core/inputs';
import useUserLookupType from '@core-adapter/_lib/hooks/use-lookup-type';
import useCompanyData from '@users/_lib/hooks/use-company-data';

export default function RegistrationForm(): ReactNode {
	const [activeStep, setActiveStep] = useState(0);
	const t = useTranslations('auth');
	const {lookupType} = useUserLookupType();
	const REGISTRATION_STEPS = getCompleteRegistrationSteps({t});
	const inputsSchema = getEmployerCompleteRegistrationInputSchema({
		t,
		lookupType
	});
	const {
		error: SubmitError,
		clearError,
		loading,
		submitStep,
		redirectToCompletedRegistrationCheckPoint
	} = useSubmitCompleteRegistration();
	const {generateTranslatedCompanyData} = useCompanyData();
	const {mutate} = useSWRConfig();

	const {data, error} = useKbFetch<IEmployer>({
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
		if (data.generalInformation) {
			data.generalInformation = {
				...data.generalInformation,
				translations: generateTranslatedCompanyData({
					companyData: data.generalInformation
				})
			};
		}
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

	const submitButtonSchema: IKbButton = {
		label:
			activeStep === REGISTRATION_STEPS.length - 1
				? t('finish')
				: t('next'),
		fullWidth: true,
		loading,
		disabled: loading || isUploading,
		type: 'submit'
	};

	const backButtonSchema: IKbButton = {
		label: t('back'),
		fullWidth: true,
		disabled: loading,
		variant: 'default'
	};

	return (
		<Container size="md" mih="100dvh" mt="xl" w="100%">
			{error && (
				<Box mb="lg">
					<KbBlockquoteMessage>
						<Text c="danger.5">{error.message}</Text>
					</KbBlockquoteMessage>
				</Box>
			)}
			{SubmitError?.message && (
				<Box mb="lg">
					<KbBlockquoteMessage>
						<Text c="danger.5">{SubmitError.message}</Text>
					</KbBlockquoteMessage>
				</Box>
			)}
			{showRegistrationForm && (
				<Group grow wrap="wrap" align="baseline">
					<Title order={5}>{inputsSchema[activeStep]?.title}</Title>
					<KbStepper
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
