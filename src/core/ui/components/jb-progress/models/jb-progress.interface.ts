import {Level} from '@core/ui/components/jb-progress/models/jb-progress.type';

export interface IJbProgressProps {
	level: Level;
	label: string;
	ProgressLevelsCount?: number;
}
