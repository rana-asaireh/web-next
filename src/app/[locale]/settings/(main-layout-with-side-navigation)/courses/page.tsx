'use client';

import {SimpleGrid, Title, Stack} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {ReactNode} from 'react';
import CourseItem from '@graduates/_lib/components/course/course-item';
import CourseListHeader from '@graduates/_lib/components/course/course-list-header';
import CourseListLoading from '@graduates/_lib/components/course/course-list-loading';
import useCourseList from '@graduates/_lib/hooks/course/use-course-list';
import {COURSES} from '@graduates/_lib/constants/course.constant';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const CoursesListPage = (): ReactNode => {
	const t = useTranslations('course');
	const {data, isLoading, handleAdd, handleEdit, handleDelete} = useCourseList();

	//TODO: to be removed on api integration
	const courses = data?.docs?.length ? data.docs : COURSES;
	const totalDocs = data?.docs?.length ? data.totalDocs : COURSES.length;

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			totalDocs={totalDocs}
			page={data?.page || 1}
			pages={data?.pages || 1}
			numberOfCards={data?.limit || 30}
			span={{base: 12, sm: 12, lg: 12}}
			headerSecondaryChildren={<CourseListHeader onClickAdd={handleAdd} />}
			contentLoading={<CourseListLoading />}
			searchResetConfig={{
				keepQueryParams: [],
				keysToRevalidate: []
			}}
			filterSchemaProps={{
				apiLink: '',
				filterSchema: []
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
