import {ITranslateFunction} from '@bloovo/web-core/models';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {ICourseListItem} from '@graduates/_lib/models/courses.interface';
import {IconClock, IconMapPin, IconStack, IconWorld} from '@tabler/icons-react';
import {ReactNode} from 'react';

export const getCourseInfoFields = ({
	course,
	locale,
	t
}: {
	course: ICourseListItem;
	locale: string;
	t: ITranslateFunction;
}): {label: string; value: string; icon: ReactNode}[] => {
	const {location_type, sector, program_duration, languages} = course ?? {};
	const joinedLanguages =
		languages
			?.map((item) => getFieldTranslation({field: item.language, translationKey: 'job_post', locale}))
			.join(t('comma')) || t('not_found');

	return [
		{
			label: t('location_type'),
			value: t(location_type) ?? t('not_found'),
			icon: <IconMapPin color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('sector'),
			value: sector ? getFieldTranslation({field: sector, translationKey: 'job_post', locale}) : t('not_found'),
			icon: <IconStack color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('duration'),
			value: program_duration ?? t('not_found'),
			icon: <IconClock color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('language'),
			value: joinedLanguages,
			icon: <IconWorld color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		}
	];
};
