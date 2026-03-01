import {ReactNode} from 'react';
import {ICourseListHeaderProps} from '@graduates/_lib/models/course.interface';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {COURSES_PERMISSIONS} from '@graduates/_lib/permissions/course.permissions';

const CourseListHeader = ({onClickAdd}: ICourseListHeaderProps): ReactNode => {
	const t = useTranslations('courses');

	return (
		<KbProtected {...COURSES_PERMISSIONS.canCreateCourse()}>
			<KbButton
				schema={{
					label: t('add'),
					leftSection: <IconPlus size={20} stroke={2} />,
					size: 'lg',
					fullWidth: false
				}}
				onClick={onClickAdd}
			/>
		</KbProtected>
	);
};

export default CourseListHeader;
