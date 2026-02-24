'use client';

import {SimpleGrid, Title, Stack} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {ReactNode} from 'react';
import CourseItem from '@graduates/_lib/components/course/course-item';
import CourseListHeader from '@graduates/_lib/components/course/course-list-header';
import CourseListLoading from '@graduates/_lib/components/course/course-list-loading';
import useCourseList from '@graduates/_lib/hooks/course/use-course-list';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {coursesListPrimaryFilterSchema} from '@graduates/_lib/utils/courses-list-primary-filter-schema';
import {COURSE_APIS} from '@graduates/_lib/constants/apis';

const CoursesListPage = (): ReactNode => {
	const t = useTranslations('courses');
	const {data, courses, totalDocs, isLoading, handleAdd, handleEdit, handleDelete} = useCourseList();

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			totalDocs={totalDocs}
			page={data?.page || 1}
			pages={data?.pages || Math.ceil(totalDocs / 10) || 1}
			numberOfCards={data?.limit || 30}
			headerSecondaryChildren={<CourseListHeader onClickAdd={handleAdd} />}
			contentLoading={<CourseListLoading />}
			searchResetConfig={{
				keysToRevalidate: [COURSE_APIS.LIST()]
			}}
			filterSchemaProps={{
				apiLink: COURSE_APIS.LIST(),
				filterSchema: coursesListPrimaryFilterSchema({t})
			}}
		>
			{!!courses.length && (
				<Stack>
					<Title order={6} c={LAYOUT_COLORS.BLACK} my="sm">
						{t('courses_count', {count: totalDocs})}
					</Title>
					<SimpleGrid cols={1}>
						{courses.map((item, index) => (
							<CourseItem
								key={item._id}
								course={item}
								index={index}
								onEdit={handleEdit}
								onDelete={handleDelete}
							/>
						))}
					</SimpleGrid>
				</Stack>
			)}
		</KbPrimaryListLayout>
	);
};

export default CoursesListPage;
