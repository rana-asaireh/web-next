import {Level} from '@core/ui/components/jb-progress/models/jb-progress.type';

export const getProgressLevelsCount = (
	level: Level,
	ProgressLevelsCount: number
): {getProgressPercentagesByLevel: number[]} => {
	const getProgressPercentagesByLevel = Array.from({
		length: ProgressLevelsCount
	}).map((item, index) =>
		getProgressValue({level, index, ProgressLevelsCount})
	);

	return {getProgressPercentagesByLevel};
};

export const getProgressValue = ({
	level,
	index,
	ProgressLevelsCount
}: {
	level: Level;
	index: number;
	ProgressLevelsCount: number;
}): number => {
	const levelConditions = {
		beginner: index === 0,
		intermediate: index === 0 || index === 1,
		expert: index < ProgressLevelsCount
	};

	return levelConditions[level] ? 100 : 0;
};
