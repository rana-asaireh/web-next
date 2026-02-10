'use client';

import React, {useState} from 'react';
import {FormProvider} from 'react-hook-form';
import {Stack, Flex, Box, Divider} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {useJobTemplatesForm} from '@jobs/_lib/hooks/job-templates/use-job-templates-form';
import {IJobTemplatesFormProps} from '@jobs/_lib/models/job-templates/job-templates-interface';
import JobTemplatesFormBasicSection from './job-templates-form-basic-section';
import JobTemplatesFormDescriptionSection from './job-templates-form-description-section';
import JobTemplatesFormLanguagesSection from './job-templates-form-languages-section';
import CardWrapperWithTitle from '@jobs/_lib/components/card-wrapper-with-title/card-wrapper-with-title';
import JobTemplatesFormOrgStructureSection from './job-templates-form-org-structure-section';
import JobTemplatesFormAdminRolesSection from './job-templates-form-admin-roles-section';
import JobTemplatesFormSalaryScaleSection from './job-templates-form-salary-scale-section';
import {handleFormErrors} from '@bloovo/web-core/error';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';

const JobTemplatesForm = ({
	jobTemplateData,
	salaryScaleLevels,
	languageTabs,
	defaultLanguage,
	jobCodeSuggestion
}: IJobTemplatesFormProps): React.ReactElement => {
	const t = useTranslations('job_templates');
	const [activeTab, setActiveTab] = useState<string>(defaultLanguage);
	const isDefaultLanguageTab = activeTab === defaultLanguage;
	const isUpdateMode = !!jobTemplateData?._id;
	const {form, isSubmitting, onSubmit} = useJobTemplatesForm({
		templateData: jobTemplateData,
		defaultLanguage,
		jobCodeSuggestion
	});

	return (
		<FormProvider {...form}>
			<form onSubmit={form.handleSubmit(onSubmit, handleFormErrors)}>
				<Stack gap="md">
					<CardWrapperWithTitle title={t('job_information')}>
						{languageTabs.length > 1 && (
							<KbTabs
								tabsWrapperSchema={{className: 'tabsWrapperLightPrimaryBg', fw: 'normal', p: 0}}
								tabSchema={{px: 'md', py: 'lg'}}
								tabs={languageTabs}
								activeTab={activeTab}
								onTabChange={(value) => setActiveTab(value as string)}
							/>
						)}
						<Box p="md">
							<JobTemplatesFormBasicSection
								isDefaultLanguage={isDefaultLanguageTab}
								activeTab={activeTab}
							/>
						</Box>
						{isDefaultLanguageTab && (
							<>
								<Divider my="sm" />
								<Box p="md">
									<JobTemplatesFormOrgStructureSection />
								</Box>
								<JobTemplatesFormAdminRolesSection />
								<JobTemplatesFormSalaryScaleSection salaryScaleLevels={salaryScaleLevels} />
							</>
						)}
					</CardWrapperWithTitle>

					{isDefaultLanguageTab && <JobTemplatesFormLanguagesSection />}
					<JobTemplatesFormDescriptionSection activeTab={activeTab} />
					<Flex justify="flex-end">
						<KbFormButtonWrapper>
							<KbButton
								schema={{
									type: 'submit',
									disabled: isSubmitting,
									loading: isSubmitting,
									label: isUpdateMode ? t('update') : t('create')
								}}
							/>
						</KbFormButtonWrapper>
					</Flex>
				</Stack>
			</form>
		</FormProvider>
	);
};

export default JobTemplatesForm;
