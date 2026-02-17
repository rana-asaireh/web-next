'use client';

import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import CourseForm from '@graduates/_lib/components/course-form/course-form';
import CourseFormLoading from '@graduates/_lib/components/course-form/course-form-loading';
import {useCoursesFormData} from '@graduates/_lib/hooks/course-form/use-courses-form-data';
import {COURSES_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {useTranslations} from 'next-intl';
import {useParams} from 'next/navigation';
import React, {ReactNode} from 'react';

const CoursesUpdatePage = (): ReactNode => {
	const {id} = useParams();
	const t = useTranslations('courses');
	const {defaultLanguage, languageTabs, isLoading, courseData} = useCoursesFormData({courseId: id as string});

	return isLoading ? (
		<CourseFormLoading />
	) : (
		<>
			<KbBackWithTitle title={t('update_course')} withBack withLocale route={COURSES_ROUTES.LIST} />
			<CourseForm courseData={courseData} defaultLanguage={defaultLanguage} languageTabs={languageTabs} />
		</>
	);
};

export default CoursesUpdatePage;
