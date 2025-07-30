import {
	dangerColorsArray,
	infoColorsArray,
	successColorsArray
} from '@bloovo/web-core/theme';
import {IconBriefcase, IconUsers} from '@tabler/icons-react';
import {IStaticData} from '@jobs/_lib/models/admin-list.interface';
import {IKbStatisticCardItem} from '@bloovo/web-core/ui';

export const generateJobStatisticCardData = ({
	statisticData
}: {
	statisticData: IStaticData | undefined;
}): IKbStatisticCardItem[] => {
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
