'use client';

import React, {useState} from 'react';
import {Card, Grid, GridCol, Text} from '@mantine/core';
import {FieldValues, FormProvider, useForm} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import JbError from '@/core/ui/components/jb-error/jb-error';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {zodResolver} from '@hookform/resolvers/zod';
import {redirectToJobListPage} from '@jobs/_lib/utils/job-submit';
import {useRouter} from 'next/navigation';
import {useAddJob} from './hooks/use-add-job';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {JOB_STATUS} from '@jobs/_lib/constants/constants';
import {removeEmptyFields} from '@/core/utils/other/form';
import {handleFormErrors} from '@core/error/error';
import JobSubmitForm from '@jobs/_lib/components/submit-job/job-submit-form/job-submit-form';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';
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

const AddJob: React.FC = () => {
	const t = useTranslations('jobs');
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
	const [ignoredValidation, setIgnoredValidation] = useState<string[]>([]);
	const [submitType, setSubmitType] = useState<'draft' | 'submit'>('submit');

	const methods = useForm({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: zodSchema,
				validateDependencyFields: true,
				ignoredValidationRules: ignoredValidation,
				fieldsToPreserveValidation: ['jobInformation.jobTitle']
			})
		)
	});

	const {error, loading, handleAddJob, handleDraftJob} = useAddJob();

	const {data} = useJbFetch<ITranslatedEntity[]>({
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
						<JbError>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error?.message}
							</Text>
						</JbError>
					)}
					<Grid justify="end" mt="lg">
						<GridCol span={{md: 3, xl: 2}}>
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
						<GridCol span={{md: 3, xl: 2}}>
							<JbButton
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
							></JbButton>
						</GridCol>
						<GridCol span={{md: 3, xl: 2}}>
							<JbButton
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
							></JbButton>
						</GridCol>
					</Grid>
				</Card>
			</form>
		</FormProvider>
	);
};

export default AddJob;
