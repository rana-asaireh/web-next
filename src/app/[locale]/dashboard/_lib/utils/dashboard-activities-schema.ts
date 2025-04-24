import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {IJbSegmentedControl} from '@/core/ui/components/jb-segmented-control/models/jb-segmented-control.interface';

export const getDashboardSegmentedActivitiesSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbSegmentedControl => {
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
