'use client';

import JbError from '@/core/ui/components/jb-error/jb-error';
import {Box, Divider, Flex, Text} from '@mantine/core';

import {useTranslations} from 'next-intl';
import {FieldValues, FormProvider, useForm} from 'react-hook-form';
import SubmitJobBenefits from '@jobs/_lib/components/submit-job/submit-job-benefits/submit-job-benefits';
import SubmitJobFormCard from '@jobs/_lib/components/submit-job/submit-job-form-card/submit-job-form-card';
import SubmitJobSkills from '@jobs/_lib/components/submit-job/submit-job-skills/submit-job-skills';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {removeEmptyFields} from '@/core/utils/other/form';
import {useJobTemplates} from './hooks/use-job-templates';
import {handleFormErrors} from '@core/error/error';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {JOB_TEMPLATE_SETTINGS_ROUTES} from '@settings/_lib/constants/constants';
import {useRouter} from 'next/navigation';
import {
	getJobTemplateAdditionalInformationSchema,
	getJobTemplateMainInformationSchema
} from '@settings/_lib/utils/job-templates-schema';
import {
	getBenefitsSchema,
	getDescriptionSchema,
	getJobRequirementsSchema,
	getJobSkillsSchema,
	getJobSubmitSchemaValidationSchema,
	getSummarySchema
} from '@jobs/_lib/schemas/job-submit-schema/job-submit-schema';

const JobTemplateForm = (): React.ReactNode => {
	const t = useTranslations('jobs');
	const router = useRouter();
	const jobTemplateInformationSchema = getJobTemplateMainInformationSchema({
		t
	});
	const jobTemplateAdditionalInformationSchema =
		getJobTemplateAdditionalInformationSchema({t});
	const summarySchema = getSummarySchema({t});
	const descriptionSchema = getDescriptionSchema({t});
	const jobRequirementsSchema = getJobRequirementsSchema({t});
	const allSchemas = [
		jobTemplateInformationSchema,
		jobTemplateAdditionalInformationSchema,
		summarySchema,
		descriptionSchema,
		jobRequirementsSchema,
		getBenefitsSchema({t})
	];

	const zodSchema = getJobSubmitSchemaValidationSchema({schemas: allSchemas});
	zodSchema.push(getJobSkillsSchema({t}));

	const {addJobTemplate, error} = useJobTemplates();

	const methods = useForm({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: zodSchema,
				validateDependencyFields: true
			})
		)
	});
	const handleAddJobTemplateSubmit = async (fieldData: FieldValues) => {
		removeEmptyFields({data: fieldData});

		await addJobTemplate(fieldData);
	};

	return (
		<FormProvider {...methods}>
			<form
				onSubmit={methods.handleSubmit(
					handleAddJobTemplateSubmit,
					handleFormErrors
				)}
			>
				<Box px="sm">
					<SubmitJobFormCard
						schema={jobTemplateInformationSchema}
						submitJobFormCardClassName="radius-bottom-0"
					></SubmitJobFormCard>
				</Box>
				<Divider mt="lg" />
				<Box px="sm">
					<SubmitJobFormCard
						schema={jobTemplateAdditionalInformationSchema}
						submitJobFormCardClassName="radius-bottom-0"
					></SubmitJobFormCard>
				</Box>
				<Divider my="md" />
				<Box px="sm">
					<SubmitJobSkills></SubmitJobSkills>
				</Box>
				<Divider my="md" />
				<Box px="sm">
					<SubmitJobFormCard
						schema={summarySchema}
						submitJobFormCardClassName="radius-0"
						isTitleWithAstrict={true}
					></SubmitJobFormCard>
				</Box>
				<Divider my="md" />
				<Box px="sm">
					<SubmitJobFormCard
						schema={descriptionSchema}
						submitJobFormCardClassName="radius-0"
						isTitleWithAstrict={true}
					></SubmitJobFormCard>
				</Box>
				<Divider my="md" />
				<Box px="sm">
					<SubmitJobFormCard
						schema={jobRequirementsSchema}
						submitJobFormCardClassName="radius-0"
						isTitleWithAstrict={true}
					></SubmitJobFormCard>
				</Box>
				<Divider my="md" />
				<Box px="sm">
					<SubmitJobBenefits></SubmitJobBenefits>
				</Box>
				{error?.message && (
					<Box p="lg">
						<JbError>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error?.message}
							</Text>
						</JbError>
					</Box>
				)}
				<Divider mb="lg" />
				<Flex justify="flex-end" gap="md" px="lg">
					<JbButton
						schema={{
							label: t('cancel'),
							fullWidth: false,
							variant: 'default'
						}}
						onClick={() =>
							router.push(
								JOB_TEMPLATE_SETTINGS_ROUTES.JOB_TEMPLATES
							)
						}
					/>
					<JbButton
						schema={{
							label: t('save'),
							fullWidth: false,
							type: 'submit'
						}}
					/>
				</Flex>
			</form>
		</FormProvider>
	);
};

export default JobTemplateForm;
