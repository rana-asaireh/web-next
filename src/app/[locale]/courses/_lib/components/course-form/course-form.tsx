'use client';

import React, {ReactNode, useState} from 'react';
import CardWrapperWithTitle from '@courses/_lib/components/card-wrapper-with-title/card-wrapper-with-title';
import {ICourseFormProps} from '@courses/_lib/models/courses.interface';
import {FormProvider} from 'react-hook-form';
import {Box, Flex, Stack} from '@mantine/core';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {useCoursesForm} from '@courses/_lib/hooks/use-courses-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import CourseFormBasicSection from './course-form-basic-section';
import CourseFormLanguagesSection from './course-form-language-section';
import CourseFormAccessSettingsSection from './course-form-access-settings-section';
import CourseFormApplicationStagesSection from './course-form-application-stages-section';
import CourseFormDescriptionAndRequirementsSection from './course-form-description-and-requirements-section';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';

const CourseForm = ({courseData, courseCodeSuggestion, defaultLanguage, languageTabs}: ICourseFormProps): ReactNode => {
	const [activeTab, setActiveTab] = useState<string>(defaultLanguage);
	const isDefaultLanguageTab = activeTab === defaultLanguage;
	const t = useTranslations('courses');
	const isUpdateMode = !!courseData?._id;
	const {form, onSubmit} = useCoursesForm({
		courseData,
		defaultLanguage,
		courseCodeSuggestion
	});
	const isFormSubmitting = form.formState.isSubmitting;

	return (
		<FormProvider {...form}>
			<form onSubmit={form.handleSubmit(onSubmit, handleFormErrors)}>
				<Stack gap="md">
					<CardWrapperWithTitle title={t('course_information')}>
						<KbTabs
							tabsWrapperSchema={{bgType: 'light', fw: 'normal', p: 0}}
							tabSchema={{px: 'md', py: 'lg'}}
							tabs={languageTabs}
							activeTab={activeTab}
							onTabChange={(value) => setActiveTab(value)}
						/>

						<Box p="md">
							<CourseFormBasicSection isDefaultLanguage={isDefaultLanguageTab} activeTab={activeTab} />
						</Box>
					</CardWrapperWithTitle>
					{isDefaultLanguageTab && <CourseFormLanguagesSection />}
					{isDefaultLanguageTab && <CourseFormAccessSettingsSection />}
					{isDefaultLanguageTab && <CourseFormApplicationStagesSection />}
					<CourseFormDescriptionAndRequirementsSection activeTab={activeTab} />
					<Flex justify="end">
						<KbFormButtonWrapper>
							<KbButton
								schema={{
									type: 'submit',
									loading: isFormSubmitting,
									disabled: isFormSubmitting,
									label: isUpdateMode ? t('update') : t('publish')
								}}
							/>
						</KbFormButtonWrapper>
					</Flex>
				</Stack>
			</form>
		</FormProvider>
	);
};

export default CourseForm;
