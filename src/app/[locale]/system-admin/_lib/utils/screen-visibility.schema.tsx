import {ITranslateFunction} from '@bloovo/web-core/models';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import ScreenVisibilityJobSection from '../components/screen-visibility-job-section';
import {
	SCREEN_VISIBILITY_JOBS_SCREENS,
	SCREEN_VISIBILITY_MAIN_SCREENS
} from '@system-admin/_lib/constants/screen-visibility';

export const getScreenVisibilityInputSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			name: SCREEN_VISIBILITY_MAIN_SCREENS.DASHBOARD,
			label: (
				<Text fw="sm" c={LAYOUT_COLORS.BLACK}>
					{t('dashboard')}
				</Text>
			),
			inputType: INPUT_TYPE.SWITCH,
			size: 'xs'
		},
		{
			name: SCREEN_VISIBILITY_MAIN_SCREENS.JOB,
			label: <Text>{t('job')}</Text>,
			inputType: INPUT_TYPE.SWITCH,
			size: 'xs',
			component: ScreenVisibilityJobSection,
			children: [
				{
					name: SCREEN_VISIBILITY_JOBS_SCREENS.DISPLAY_JOB_SCREEN,
					label: <Text>{t('display_job_screen')}</Text>,
					inputType: INPUT_TYPE.SWITCH,
					size: 'xs'
				},
				{
					name: SCREEN_VISIBILITY_JOBS_SCREENS.DISPLAY_INTERVIEWS_SCREEN,
					label: <Text>{t('display_interviews_screen')}</Text>,
					inputType: INPUT_TYPE.SWITCH,
					size: 'xs'
				},
				{
					name: SCREEN_VISIBILITY_JOBS_SCREENS.DISPLAY_SHARED_PROFILES_SCREEN,
					label: <Text>{t('display_shared_profiles_screen')}</Text>,
					inputType: INPUT_TYPE.SWITCH,
					size: 'xs'
				},
				{
					name: SCREEN_VISIBILITY_JOBS_SCREENS.DISPLAY_SHARED_OFFERS_SCREEN,
					label: <Text>{t('display_shared_offers_screen')}</Text>,
					inputType: INPUT_TYPE.SWITCH,
					size: 'xs'
				},
				{
					name: SCREEN_VISIBILITY_JOBS_SCREENS.DISPLAY_SHARED_APPLICANTS_SCREEN,
					label: <Text>{t('display_shared_applicants_screen')}</Text>,
					inputType: INPUT_TYPE.SWITCH,
					size: 'xs'
				},
				{
					name: SCREEN_VISIBILITY_JOBS_SCREENS.COURSES,
					label: <Text>{t('courses')}</Text>,
					inputType: INPUT_TYPE.SWITCH,
					size: 'xs'
				}
			]
		},
		{
			name: SCREEN_VISIBILITY_MAIN_SCREENS.CANDIDATES,
			label: <Text>{t('candidates')}</Text>,
			inputType: INPUT_TYPE.SWITCH,
			size: 'xs'
		},
		{
			name: SCREEN_VISIBILITY_MAIN_SCREENS.AGENCIES,
			label: <Text>{t('agencies')}</Text>,
			inputType: INPUT_TYPE.SWITCH,
			size: 'xs'
		},
		{
			name: SCREEN_VISIBILITY_MAIN_SCREENS.FOLDERS,
			label: <Text>{t('folders')}</Text>,
			inputType: INPUT_TYPE.SWITCH,
			size: 'xs'
		},
		{
			name: SCREEN_VISIBILITY_MAIN_SCREENS.GRADUATES,
			label: <Text>{t('graduates')}</Text>,
			inputType: INPUT_TYPE.SWITCH,
			size: 'xs'
		},
		{
			name: SCREEN_VISIBILITY_MAIN_SCREENS.SETTINGS,
			label: <Text>{t('settings')}</Text>,
			inputType: INPUT_TYPE.SWITCH,
			size: 'xs'
		}
	];
};
