import {useLocalStorage} from '@mantine/hooks';
import {arrayMove} from '@dnd-kit/sortable';
import {IJobDetailStat} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';
import {DEFAULT_JOB_DETAILS_STATS} from '@dashboard/_lib/constants/dashboard-job-details.constants';
import {IUseDashboardJobDetailsLayout} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';

export const useDashboardJobDetailsLayout = (): IUseDashboardJobDetailsLayout => {
	const [stats, setStats] = useLocalStorage<IJobDetailStat[]>({
		key: 'dashboard-job-details-stats-v1',
		defaultValue: DEFAULT_JOB_DETAILS_STATS
	});

	const reorderStats = (activeId: string, overId: string) => {
		setStats((currentStats) => {
			const oldIndex = currentStats.findIndex((stat) => stat.id === activeId);
			const newIndex = currentStats.findIndex((stat) => stat.id === overId);

			return arrayMove(currentStats, oldIndex, newIndex);
		});
	};

	const toggleStatVisibility = (id: string) => {
		setStats((currentStats) =>
			currentStats.map((stat) => (stat.id === id ? {...stat, isHidden: !stat.isHidden} : stat))
		);
	};

	return {stats, reorderStats, toggleStatVisibility};
};
