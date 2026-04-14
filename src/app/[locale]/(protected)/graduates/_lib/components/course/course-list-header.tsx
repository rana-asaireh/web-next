import {ReactNode} from 'react';
import {ICourseListHeaderProps} from '@graduates/_lib/models/courses.interface';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {COURSES_PERMISSIONS} from '@graduates/_lib/permissions/courses.permissions';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@providers/current-user-provider';

const CourseListHeader = ({onClickAdd}: ICourseListHeaderProps): ReactNode => {
	const t = useTranslations('courses');
	const {settings} = useWebsiteSettings();
	const {userFullData} = useCurrentUserContext();

	return (
		<KbProtected
			{...COURSES_PERMISSIONS.canViewCreateCoursePage({user: userFullData!, websiteSettings: settings!})}
		>
			<KbButton
				schema={{
					label: t('create_new'),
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
