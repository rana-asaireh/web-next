import {
	infoColorsArray,
	LAYOUT_COLORS,
	successColorsArray
} from '@core/ui/theme/constants';
import {IconUsers} from '@tabler/icons-react';
import {IJbStatisticCardItem} from '@core/ui/components/models/static-card.interface';
import {IEmployersStaticData} from '@users/_lib/models/employers.interface';

export const generateEmployersStatisticData = ({
	statisticData
}: {
	statisticData: IEmployersStaticData | undefined;
}): IJbStatisticCardItem[] => {
	return [
		{
			label: 'total_no_of_registered',
			value: statisticData?.allEmployers ?? 0,
			color: infoColorsArray[5],
			icon: IconUsers
		},
		{
			label: 'total_no_of_active',
			value: statisticData?.activeEmployers ?? 0,
			color: successColorsArray[5],
			icon: IconUsers
		},
		{
			label: 'total_no_of_pending',
			value: statisticData?.pendingEmployers ?? 0,
			color: LAYOUT_COLORS.PENDING_COLOR,
			icon: IconUsers
		}
	];
};
