import {ITranslateFunction} from '@bloovo/web-core/models';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import {
	ICourse,
	ICourseBasicDetails,
	ICourseLanguage,
	ICourseListItem,
	ICourseScheduleDetail,
	ICourseTranslationFields,
	IJobseekerCourseDetailsSection,
	IJobseekerCourseDetailsSidebarField
} from '@graduates/_lib/models/courses.interface';
import {
	IconCalendarEvent,
	IconCalendarX,
	IconClock,
	IconClockHour5,
	IconMapPin,
	IconStack,
	IconWorld
} from '@tabler/icons-react';
import {ReactNode} from 'react';
import {TranslationDetails} from '@bloovo/web-core/ui';

type ICourseDetailsParams = {
	course: ICourse | undefined;
	locale: string;
	t: ITranslateFunction;
};

const getTranslatedLanguages = ({
	languages,
	locale,
	t
}: {
	languages: ICourseLanguage[] | undefined;
	locale: string;
	t: ITranslateFunction;
}): string =>
	languages
		?.map((item) => getFieldTranslation({field: item.language, translationKey: 'job_post', locale}))
		.join(t('comma_with_space')) || t('not_available');

export const getCourseTranslationsFields = ({course, locale, t}: ICourseDetailsParams): ICourseTranslationFields => {
	const {basic_details, extra_details, preferable} = course ?? {};
	const {job_country, job_city} = extra_details ?? {};

	const [courseTitle, courseDescription, keyFeatures, mainObjectives] = [
		'title',
		'description',
		'key_features',
		'main_objectives'
	].map(
		(key) =>
			getFieldTranslation({
				field: course,
				translationKey: key as keyof TranslationDetails,
				locale: locale
			}) ||
			basic_details?.[key as keyof ICourseBasicDetails] ||
			t('not_available')
	);

	const cityName = job_city?.[0]
		? getFieldTranslation({field: job_city[0], translationKey: 'job_post', locale: locale})
		: undefined;
	const countryName = job_country
		? getFieldTranslation({field: job_country, translationKey: 'job_post', locale: locale})
		: undefined;
	const location = [cityName, countryName].filter(Boolean).join(t('comma_with_space')) || null;
	const languages = getTranslatedLanguages({languages: preferable?.languages, locale: locale, t});

	return {courseTitle, courseDescription, keyFeatures, mainObjectives, location, languages};
};

export const getCourseScheduleDetails = ({course, locale, t}: ICourseDetailsParams): ICourseScheduleDetail[] => {
	const {basic_details, extra_details} = course ?? {};
	const {program_duration} = basic_details ?? {};
	const {start_date, expiry_date} = extra_details ?? {};

	return [
		{
			label: t('start_date'),
			value: start_date ? formatDate({dateString: start_date, locale}) : t('not_available'),
			icon: <IconCalendarEvent color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('expiry_date'),
			value: expiry_date ? formatDate({dateString: expiry_date, locale}) : t('not_available'),
			icon: <IconCalendarX color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('program_duration'),
			value: program_duration ?? t('not_available'),
			icon: <IconClockHour5 color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		}
	];
};

export const getCourseSidebarFields = ({
	course,
	locale,
	t
}: ICourseDetailsParams): IJobseekerCourseDetailsSidebarField[] => {
	const {basic_details, extra_details, preferable} = course ?? {};
	const {training_partner} = basic_details ?? {};
	const {sector} = extra_details ?? {};

	return [
		{
			label: t('languages'),
			value: getTranslatedLanguages({languages: preferable?.languages, locale: locale, t})
		},
		{
			label: t('training_partner'),
			value: training_partner ?? t('not_available')
		},
		{
			label: t('sector'),
			value: sector
				? getFieldTranslation({field: sector, translationKey: 'job_post', locale: locale})
				: t('not_available')
		}
	];
};

export const getCourseContentSections = ({
	course,
	locale,
	t
}: ICourseDetailsParams): IJobseekerCourseDetailsSection[] => {
	const {courseDescription, mainObjectives, keyFeatures} = getCourseTranslationsFields({course, locale, t});

	return [
		{key: 'description', value: courseDescription},
		{key: 'main_objectives', value: mainObjectives},
		{key: 'key_features', value: keyFeatures}
	];
};

export const getCourseInfoFields = ({
	course,
	locale,
	t
}: {
	course: ICourseListItem;
	locale: string;
	t: ITranslateFunction;
}): {label: string; value: string; icon: ReactNode}[] => {
	const {basic_details, extra_details, preferable} = course ?? {};
	const {location_type, program_duration} = basic_details ?? {};
	const {sector} = extra_details ?? {};
	const {languages} = preferable ?? {};
	const joinedLanguages = getTranslatedLanguages({languages, locale, t});

	return [
		{
			label: t('location_type'),
			value: !!location_type ? t(location_type) : t('not_available'),
			icon: <IconMapPin color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('sector'),
			value: sector
				? getFieldTranslation({field: sector, translationKey: 'job_post', locale})
				: t('not_available'),
			icon: <IconStack color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('duration'),
			value: program_duration ?? t('not_available'),
			icon: <IconClock color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		},
		{
			label: t('language'),
			value: joinedLanguages,
			icon: <IconWorld color="var(--mantine-color-primary-filled)" size={20} stroke={2} />
		}
	];
};
