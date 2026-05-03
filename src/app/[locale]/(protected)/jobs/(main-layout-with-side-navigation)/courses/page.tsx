'use client';

import {SimpleGrid, Title, Stack} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {ReactNode} from 'react';
import CourseItem from '@graduates/_lib/components/course/course-item';
import CourseListHeader from '@graduates/_lib/components/course/course-list-header';
import CourseListLoading from '@graduates/_lib/components/course/course-list-loading';
import useCoursesList from '@graduates/_lib/hooks/courses/use-courses-list';
import {useLocale, useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {coursesListPrimaryFilterSchema} from '@graduates/_lib/utils/courses-list-primary-filter-schema';
import {COURSES_APIS} from '@graduates/_lib/constants/apis';

const CoursesListPage = (): ReactNode => {
	const t = useTranslations('courses');
	const locale = useLocale().toUpperCase();
	const {data, courses, totalDocs, isLoading, handleAdd, handleEdit, handleClickDeleteOrRestore} = useCoursesList();

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			totalDocs={totalDocs}
			page={data?.page || 1}
			pages={Math.ceil(totalDocs / 10) || 1}
			numberOfCards={data?.limit || 30}
			headerSecondaryChildren={<CourseListHeader onClickAdd={handleAdd} />}
			contentLoading={<CourseListLoading />}
			searchResetConfig={{
				keysToRevalidate: [COURSES_APIS.LIST()]
			}}
			filterSchemaProps={{
				apiLink: COURSES_APIS.LIST(),
				filterSchema: coursesListPrimaryFilterSchema({t, locale})
			}}
		>
			{!!courses.length && (
				<Stack>
					<Title order={6} c={LAYOUT_COLORS.BLACK} my="sm">
						{t('courses_count', {count: totalDocs})}
					</Title>
					<SimpleGrid cols={1}>
						{courses.map((item) => (
							<CourseItem
								key={item._id}
								course={item}
								onEdit={handleEdit}
								onClickDeleteOrRestore={handleClickDeleteOrRestore}
							/>
						))}
					</SimpleGrid>
				</Stack>
			)}
		</KbPrimaryListLayout>
	);
};

export default CoursesListPage;
