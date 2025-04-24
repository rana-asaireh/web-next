'use client';

import {Box, Divider, Text, Flex} from '@mantine/core';

import JbError from '@/core/ui/components/jb-error/jb-error';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {useLocale, useTranslations} from 'next-intl';
import {FieldValues, FormProvider, useForm} from 'react-hook-form';
import SubmitJobBenefits from '@jobs/_lib/components/submit-job/submit-job-benefits/submit-job-benefits';
import SubmitJobFormCard from '@jobs/_lib/components/submit-job/submit-job-form-card/submit-job-form-card';
import SubmitJobSkills from '@jobs/_lib/components/submit-job/submit-job-skills/submit-job-skills';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {prepareFormData, removeEmptyFields} from '@/core/utils/other/form';
import {useJobTemplates} from './hooks/use-job-templates';
import {handleFormErrors} from '@core/error/error';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {JOB_TEMPLATES_LINKS} from '@settings/_lib/constants/api';
import {useParams, useRouter} from 'next/navigation';
import {useEffect, useState} from 'react';
import {IJobTemplate} from './models/job-templates-interface';
import {JOB_TEMPLATE_SETTINGS_ROUTES} from '@settings/_lib/constants/constants';
import {LANGUAGES} from '@/core/models/core.type';
import {LOOKUP_TYPES} from '@/core/ui/components/jb-inputs/jb-lookup/constants/constants';
import {
	getJobTemplateAdditionalInformationSchema,
	getJobTemplateMainInformationSchema
} from '@settings/_lib/utils/job-templates-schema';
import {UserType} from '@users/_lib/models/user.type';
import {
	getBenefitsSchema,
	getDescriptionSchema,
	getJobRequirementsSchema,
	getJobSkillsSchema,
	getJobSubmitSchemaValidationSchema,
	getSummarySchema
} from '@jobs/_lib/schemas/job-submit-schema/job-submit-schema';

const EditJobTemplateForm = (): React.ReactNode => {
	const t = useTranslations('jobs');
	const router = useRouter();
	const locale = useLocale().toUpperCase() as LANGUAGES;

	const params = useParams<{jobTemplateId: string}>();
	const [isDataSet, setIsDataSet] = useState(false);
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
	const {editJobTemplate, error} = useJobTemplates();

	const {data, isLoading} = useJbFetch<IJobTemplate>({
		url: JOB_TEMPLATES_LINKS.GET_JOB_TEMPLATE_DATA(params.jobTemplateId)
	});

	const methods = useForm({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: zodSchema,
				validateDependencyFields: true
			})
		)
	});
	const handleEditJobTemplate = async (fieldData: FieldValues) => {
		removeEmptyFields({data: fieldData});
		await editJobTemplate({
			jobTemplateId: params.jobTemplateId,
			data: fieldData
		});
	};

	useEffect(() => {
		if (!isDataSet && data && !isLoading) {
			const cloneDataToView = {...data};
			prepareFormData(
				cloneDataToView,
				locale,
				LOOKUP_TYPES.JOB_POST as UserType
			);
			methods.reset(cloneDataToView);
			setIsDataSet(true);
		}
	}, [isDataSet, data]);

	return (
		<FormProvider {...methods}>
			<form
				onSubmit={methods.handleSubmit(
					handleEditJobTemplate,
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

export default EditJobTemplateForm;
