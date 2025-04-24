import {LookingStatusLevel} from '@core/ui/components/jb-looking-status/models/jb-looking-status.type';

export interface IJbLookingStatus {
	lookingStatusLevel: LookingStatusLevel;
}

export interface IStatusLevels {
	statusBarBg: string[];
	statusLabel: string;
	statusLabelColor: string;
}
