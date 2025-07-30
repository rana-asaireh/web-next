'use client';

import React, {useState} from 'react';
import {Card, Grid, GridCol, Text} from '@mantine/core';
import {FieldValues, FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {redirectToJobListPage} from '@jobs/_lib/utils/job-submit';
import {useRouter} from 'next/navigation';
import {useAddJob} from './hooks/use-add-job';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {JOB_STATUS} from '@jobs/_lib/constants/constants';
import JobSubmitForm from '@jobs/_lib/components/submit-job/job-submit-form/job-submit-form';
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
import {removeEmptyFields} from '@bloovo/web-core/utils';
import {ITranslatedEntity, KbButton, KbError} from '@bloovo/web-core/ui';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {handleFormErrors} from '@bloovo/web-core/error';
import useUserLookupType from '@core-adapter/_lib/hooks/use-lookup-type';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const AddJob: React.FC = () => {
	const t = useTranslations('jobs');
	const router = useRouter();
	const {lookupType} = useUserLookupType();

	const jobInformationSchema = getJobInformationSchema({
		t,
		lookupType
	});
	const jobAdditionalInformationSchema = getJobAdditionalInformationSchema({
		t,
		lookupType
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
	zodSchema.push(getJobSkillsSchema({t, lookupType}));
	const [ignoredValidation, setIgnoredValidation] = useState<string[]>([]);
	const [submitType, setSubmitType] = useState<'draft' | 'submit'>('submit');

	const methods = useZodForm({
		inputSchema: zodSchema,
		validateDependencyFields: true,
		ignoredValidationRules: ignoredValidation,
		fieldsToPreserveValidation: ['jobInformation.jobTitle']
	});

	const {error, loading, handleAddJob, handleDraftJob} = useAddJob();

	const {data} = useKbFetch<ITranslatedEntity[]>({
		url: JOBS_API_LINKS.JOB_STATUS
	});

	const handleJobSubmit = async (fieldData: FieldValues) => {
		removeEmptyFields({data: fieldData});
		if (submitType === 'submit') {
			handleAddJob({
				data: fieldData,
				jobStatus: data,
				statusName: JOB_STATUS.PUBLISHED,
				router
			});
		} else {
			handleDraftJob({
				data: fieldData,
				jobStatus: data,
				statusName: JOB_STATUS.DRAFT,
				router
			});
		}
	};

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
						<KbError>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error?.message}
							</Text>
						</KbError>
					)}
					<Grid justify="end" mt="lg">
						<GridCol span={{md: 3, xl: 2}}>
							<KbButton
								schema={{
									label: t('cancel'),
									fullWidth: true,
									disabled: loading,
									variant: 'default'
								}}
								onClick={() => redirectToJobListPage({router})}
							></KbButton>
						</GridCol>
						<GridCol span={{md: 3, xl: 2}}>
							<KbButton
								schema={{
									label: t('save_as_a_draft'),
									fullWidth: true,
									disabled: loading,
									variant: 'default',
									type: 'submit'
								}}
								onClick={() => {
									setIgnoredValidation(['required']);
									setSubmitType('draft');
								}}
							></KbButton>
						</GridCol>
						<GridCol span={{md: 3, xl: 2}}>
							<KbButton
								schema={{
									label: t('publish_now'),
									type: 'submit',
									disabled: loading,
									fullWidth: true
								}}
								onClick={() => {
									setIgnoredValidation([]);
									setSubmitType('submit');
								}}
							></KbButton>
						</GridCol>
					</Grid>
				</Card>
			</form>
		</FormProvider>
	);
};

export default AddJob;
