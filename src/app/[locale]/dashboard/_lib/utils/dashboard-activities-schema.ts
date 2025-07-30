import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbSegmentedControl} from '@bloovo/web-core/ui';

export const getDashboardSegmentedActivitiesSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbSegmentedControl => {
	return {
		name: 'timeRange',
		inputType: INPUT_TYPE.SEGMENTED_CONTROL,
		options: [
			{
				label: t('last_24hr'),
				value: '24Hours'
			},
			{
				label: t('last_48hr'),
				value: '48Hours'
			},
			{
				label: t('last_week'),
				value: '1Week'
			}
		]
	};
};
