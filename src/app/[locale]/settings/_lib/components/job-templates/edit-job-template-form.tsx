'use client';

import {Box, Divider, Text, Flex} from '@mantine/core';

import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useLocale, useTranslations} from 'next-intl';
import {FieldValues, FormProvider} from 'react-hook-form';
import SubmitJobBenefits from '@jobs/_lib/components/submit-job/submit-job-benefits/submit-job-benefits';
import SubmitJobFormCard from '@jobs/_lib/components/submit-job/submit-job-form-card/submit-job-form-card';
import SubmitJobSkills from '@jobs/_lib/components/submit-job/submit-job-skills/submit-job-skills';
import {useJobTemplates} from './hooks/use-job-templates';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {JOB_TEMPLATES_LINKS} from '@settings/_lib/constants/api';
import {useParams, useRouter} from 'next/navigation';
import {useEffect, useState} from 'react';
import {IJobTemplate} from './models/job-templates-interface';
import {JOB_TEMPLATE_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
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
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {handleFormErrors} from '@bloovo/web-core/error';
import {LOOKUP_TYPES} from '@bloovo/web-core/inputs';
import {KbError, KbButton} from '@bloovo/web-core/ui';
import {prepareFormData, removeEmptyFields} from '@bloovo/web-core/utils';
import useUserLookupType from '@core-adapter/_lib/hooks/use-lookup-type';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const EditJobTemplateForm = (): React.ReactNode => {
	const t = useTranslations('jobs');
	const router = useRouter();
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;

	const params = useParams<{jobTemplateId: string}>();
	const [isDataSet, setIsDataSet] = useState(false);
	const {lookupType} = useUserLookupType();

	const jobTemplateInformationSchema = getJobTemplateMainInformationSchema({
		t,
		lookupType
	});
	const jobTemplateAdditionalInformationSchema =
		getJobTemplateAdditionalInformationSchema({t, lookupType});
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
	zodSchema.push(getJobSkillsSchema({t, lookupType}));
	const {editJobTemplate, error} = useJobTemplates();

	const {data, isLoading} = useKbFetch<IJobTemplate>({
		url: JOB_TEMPLATES_LINKS.GET_JOB_TEMPLATE_DATA(params.jobTemplateId)
	});

	const methods = useZodForm({
		inputSchema: zodSchema,
		validateDependencyFields: true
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
				LOOKUP_TYPES.ADMIN as UserType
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
						<KbError>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error?.message}
							</Text>
						</KbError>
					</Box>
				)}
				<Divider mb="lg" />

				<Flex justify="flex-end" gap="md" px="lg">
					<KbButton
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
					<KbButton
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
