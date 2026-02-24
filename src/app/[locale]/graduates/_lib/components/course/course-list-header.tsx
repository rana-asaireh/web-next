import {ReactNode} from 'react';
import {ICourseListHeaderProps} from '@graduates/_lib/models/course.interface';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';

const CourseListHeader = ({onClickAdd}: ICourseListHeaderProps): ReactNode => {
	const t = useTranslations('courses');

	return (
		<KbButton
			schema={{
				label: t('add'),
				leftSection: <IconPlus size={20} stroke={2} />,
				size: 'lg',
				fullWidth: false
			}}
			onClick={onClickAdd}
		/>
	);
};

export default CourseListHeader;
