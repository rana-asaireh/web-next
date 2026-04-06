import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbSegmentedControl} from '@bloovo/web-core/ui';

export const getDashboardSegmentedActivitiesSchema = ({t}: {t: ITranslateFunction}): IKbSegmentedControl => {
	return {
		name: 'activity_days_limit',
		inputType: INPUT_TYPE.SEGMENTED_CONTROL,
		options: [
			{
				label: t('last_24hr'),
				value: '1'
			},
			{
				label: t('last_48hr'),
				value: '2'
			},
			{
				label: t('last_week'),
				value: '7'
			}
		]
	};
};
