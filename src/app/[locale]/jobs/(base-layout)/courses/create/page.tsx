'use client';

import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import CourseForm from '@graduates/_lib/components/course-form/course-form';
import CourseFormLoading from '@graduates/_lib/components/course-form/course-form-loading';
import {useCoursesFormData} from '@graduates/_lib/hooks/course-form/use-courses-form-data';
import {COURSES_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {useTranslations} from 'next-intl';
import React, {ReactNode} from 'react';

const CoursesCreatePage = (): ReactNode => {
	const t = useTranslations('courses');
	const {courseCodeSuggestion, defaultLanguage, languageTabs, isLoading} = useCoursesFormData();

	return isLoading ? (
		<CourseFormLoading />
	) : (
		<>
			<KbBackWithTitle title={t('add_new_course')} withBack withLocale route={COURSES_ROUTES.LIST} />
			<CourseForm
				courseCodeSuggestion={courseCodeSuggestion}
				defaultLanguage={defaultLanguage}
				languageTabs={languageTabs}
			/>
		</>
	);
};

export default CoursesCreatePage;
