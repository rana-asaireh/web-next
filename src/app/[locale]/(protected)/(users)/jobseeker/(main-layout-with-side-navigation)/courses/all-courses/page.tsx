'use client';

import React from 'react';
import {Stack} from '@mantine/core';
import JobseekerCourseCard from '@graduates/_lib/components/jobseeker-courses/jobseeker-courses-card';
import useJobseekerCoursesList from '@graduates/_lib/hooks/courses/use-jobseeker-courses-list';
import {COURSES_APIS} from '@graduates/_lib/constants/apis';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {getJobSeekerAllCoursesFilters} from '@graduates/_lib/utils/courses-list-primary-filter-schema';
import {useLocale, useTranslations} from 'next-intl';
import JobSeekerCoursesLoading from '@graduates/_lib/components/jobseeker-courses/job-seeker-courses-loading';

const AllCoursesPage = (): React.ReactNode => {
	const t = useTranslations('courses');
	const locale = useLocale().toUpperCase();
	const {coursesList, error, isLoading} = useJobseekerCoursesList();
	const {page, totalPages, totalDocs, docs: courseDocs = []} = coursesList || {};

	return (
		<KbPrimaryListLayout
			filterSchemaProps={{
				filterSchema: getJobSeekerAllCoursesFilters({t, locale}),
				apiLink: COURSES_APIS.LIST()
			}}
			page={page}
			error={error}
			pages={totalPages}
			isLoading={isLoading}
			totalDocs={totalDocs}
			contentLoading={<JobSeekerCoursesLoading />}
			searchResetConfig={{keysToRevalidate: [COURSES_APIS.LIST()]}}
			searchCustomConfigs={{customSearchKey: 'title'}}
		>
			<Stack gap="md">
				{courseDocs.map((course) => (
					<JobseekerCourseCard key={course._id} course={course} />
				))}
			</Stack>
		</KbPrimaryListLayout>
	);
};

export default AllCoursesPage;
