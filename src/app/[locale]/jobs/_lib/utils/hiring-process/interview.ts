import {LanguagesAbbreviations} from '@/core/models/translation.interface';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import {mutate} from 'swr';
import {
	HIRING_PROCESS_STATUS,
	INTERVIEW_ADDRESS_TYPES
} from '@jobs/_lib/constants/hiring-process';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {
	IInterviewAddress,
	IInterviewLocation
} from '@jobs/_lib/models/hiring-process/interview.interface';
import {InterviewLocationType} from '@jobs/_lib/models/hiring-process/interview.type';

export const getInterviewDurations = ({
	t
}: {
	t: ITranslateFunction;
}): {
	label: string;
	duration?: number;
}[] => {
	return [
		{label: `15 ${t('minute')}`, duration: 15},
		{label: `30 ${t('minute')}`, duration: 30},
		{label: `45 ${t('minute')}`, duration: 45},
		{label: `60 ${t('minute')}`, duration: 60},
		{label: t('custom'), duration: 0}
	];
};

export const getInterviewTimeZone = ({
	locale,
	timeZone
}: {
	locale: LanguagesAbbreviations;
	timeZone: ITranslatedEntity;
}): string => {
	return (
		timeZone?.translations?.[locale.toUpperCase() as LanguagesAbbreviations]
			?.Admin || timeZone?.name
	);
};

export const getInterviewAddress = ({
	address,
	locale
}: {
	address: IInterviewAddress;
	locale: LanguagesAbbreviations;
}): string | undefined => {
	return (
		address?.translations?.[locale?.toUpperCase() as LanguagesAbbreviations]
			?.name || address?.name
	);
};

export const revalidateInterviewHistory = ({
	applicationId,
	currentStageId
}: {
	applicationId: string;
	currentStageId: string;
}): void => {
	mutate(
		`${HIRING_PROCESS_API_LINKS.INTERVIEW_HISTORY}/${applicationId}?stage=${currentStageId}`
	);
};
export const getInterviewStatus = ({
	status,
	t
}: {
	status: string;
	t: ITranslateFunction;
}): string => {
	switch (status) {
		case HIRING_PROCESS_STATUS.PENDING:
			return t('pending');
		case HIRING_PROCESS_STATUS.ACCEPTED:
			return t('accepted');
		default:
			return t('rejected');
	}
};
export const getInterviewStatusColor = ({status}: {status: string}): string => {
	switch (status) {
		case HIRING_PROCESS_STATUS.PENDING:
			return LAYOUT_COLORS.YELLOW_COLOR;
		case HIRING_PROCESS_STATUS.ACCEPTED:
			return LAYOUT_COLORS.SUCCESS_COLOR;
		default:
			return LAYOUT_COLORS.DANGER_COLOR;
	}
};

export const getInterviewLocation = ({
	locationType,
	location
}: {
	locationType: InterviewLocationType;
	location: string;
}): IInterviewLocation => {
	const interviewLocationTypeHandler: Record<
		InterviewLocationType,
		(payload: {location: string}) => IInterviewLocation
	> = {
		map: ({location}) => ({
			type: INTERVIEW_ADDRESS_TYPES.MAP_LOCATION,
			mapLocation: location
		}),
		dropdown: ({location}) => ({
			type: INTERVIEW_ADDRESS_TYPES.EMPLOYER_LOCATION,
			address: location
		})
	};

	const handler = interviewLocationTypeHandler[locationType];
	if (handler) {
		return handler({location});
	}

	return interviewLocationTypeHandler.dropdown({location});
};
