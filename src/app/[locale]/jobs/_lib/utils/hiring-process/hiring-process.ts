import {HIRING_PROCESS_STAGES_COMPONENTS_MAP} from '@jobs/_lib/constants/hiring-process';
import {IHiringProcessStagePayload} from '@jobs/_lib/models/hiring-process/hiring-process-stages.interface';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {HIRING_PROCESS_STATUS} from '@jobs/_lib/constants/hiring-process';
import {HiringProcessStage} from '@jobs/_lib/models/hiring-process.type';
import {
	HIRING_PROCESS_API_LINKS,
	JOBS_API_LINKS
} from '@jobs/_lib/constants/apis';
import {mutate} from 'swr';
import {revalidateByBaseApiKeys} from '@core/utils/swr';

export const getHiringProcessStageActiveComponent = (
	hiringProcessStage?: HiringProcessStage
): React.FC<IHiringProcessStagePayload> | null => {
	return hiringProcessStage !== undefined
		? HIRING_PROCESS_STAGES_COMPONENTS_MAP[hiringProcessStage] || null
		: null;
};

export const hiringProcessStatusColor = ({
	status
}: {
	status: string;
}): string => {
	const statusColors: {[key: string]: string} = {
		[HIRING_PROCESS_STATUS.PENDING]: 'yellow.5',
		[HIRING_PROCESS_STATUS.REJECTED]: LAYOUT_COLORS.DANGER_COLOR,
		[HIRING_PROCESS_STATUS.ACCEPTED]: LAYOUT_COLORS.SUCCESS_COLOR
	};

	return statusColors[status] || LAYOUT_COLORS.INFO_HEADING;
};

export const revalidateJobApplication = ({
	applicationId
}: {
	applicationId: string;
}): void => {
	mutate(
		`${JOBS_API_LINKS.GET_JOB_APPLICATION_BY_ID}`.replace(
			'{id}',
			applicationId
		)
	);
};
export const revalidateApplicationsList = (): void => {
	revalidateByBaseApiKeys({
		keysToRevalidate: [`${JOBS_API_LINKS.JOB_APPLICATIONS_LIST}`]
	});
};
export const revalidateTeamFeeds = ({
	applicationId
}: {
	applicationId: string;
}): void => {
	mutate(
		`${HIRING_PROCESS_API_LINKS.GET_TEAM_FEEDS}?jobApplication=${applicationId as string}`
	);
};

export const revalidateRatings = ({
	applicationId
}: {
	applicationId: string;
}): void => {
	mutate(
		`${HIRING_PROCESS_API_LINKS.GET_RATINGS}?jobApplication=${applicationId as string}`
	);
};

export const formatReviwerRateName = ({
	ratingEmployerFullName,
	companyName,
	fullName
}: {
	ratingEmployerFullName?: string;
	companyName?: string;
	fullName?: string;
}): string => {
	return `${
		companyName
			? ratingEmployerFullName + ` (${companyName})`
			: fullName || ''
	}`;
};
