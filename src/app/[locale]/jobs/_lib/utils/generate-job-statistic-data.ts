import {
	dangerColorsArray,
	infoColorsArray,
	successColorsArray
} from '@core/ui/theme/constants';
import {IconBriefcase, IconUsers} from '@tabler/icons-react';
import {IJbStatisticCardItem} from '@core/ui/components/models/static-card.interface';
import {IStaticData} from '@jobs/_lib/models/admin-list.interface';

export const generateJobStatisticCardData = ({
	statisticData
}: {
	statisticData: IStaticData | undefined;
}): IJbStatisticCardItem[] => {
	return [
		{
			label: 'total_no_of_jobs',
			value: statisticData?.allJobs ?? 0,
			color: infoColorsArray[5],
			icon: IconBriefcase
		},
		{
			label: 'total_no_of_published_jobs',
			value: statisticData?.publishedJobs ?? 0,
			color: successColorsArray[5],
			icon: IconBriefcase
		},
		{
			label: 'total_no_of_expired_jobs',
			value: statisticData?.expiredJobs ?? 0,
			color: dangerColorsArray[5],
			icon: IconBriefcase
		},
		{
			label: 'total_no_of_applications',
			value: statisticData?.allApplications ?? 0,
			color: infoColorsArray[5],
			icon: IconUsers
		}
	];
};
