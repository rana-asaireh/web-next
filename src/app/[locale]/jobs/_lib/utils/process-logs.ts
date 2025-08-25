import {
	LanguagesAbbreviations,
	ITranslateFunction
} from '@bloovo/web-core/models';
import {
	isValidDateString,
	convertArrayToString,
	formatDate
} from '@bloovo/web-core/utils';
import {IProcessLogStage} from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/models/process-logs.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const getProcessLogStage = ({
	stage,
	locale
}: {
	stage: IProcessLogStage;
	locale: string;
}): string | undefined => {
	return (
		stage?.translations?.[locale.toUpperCase() as LanguagesAbbreviations]
			?.name || stage?.name
	);
};

export const getProcessLogManagementPanelTabs = ({
	t,
	feedsCount = 0,
	ratingsCount = 0,
	documentsCount = 0
}: {
	t: ITranslateFunction;
	feedsCount?: number;
	ratingsCount?: number;
	documentsCount?: number;
}): {
	value: string;
	label: string;
	requiredPermissions?: string[];
}[] => {
	return [
		{
			value: 'hiring_process',
			label: t('hiring_process')
		},
		{
			value: 'profile',
			label: t('profile')
		},
		{
			value: 'process_logs',
			label: t('process_logs')
		},
		{
			value: 'team_feeds',
			label: `${t('team_feeds')} (${feedsCount})`,
			requiredPermissions: [USER_PERMISSIONS.JOB_APPLICATION_TEAM_FEEDS]
		},
		{
			value: 'rating',
			label: `${t('rating')} (${ratingsCount})`,
			requiredPermissions: [
				USER_PERMISSIONS.JOB_APPLICATION_RATE_APPLICANT
			]
		},
		{
			value: 'documents',
			label: `${t('documents')} (${documentsCount})`,
			requiredPermissions: [
				USER_PERMISSIONS.JOB_APPLICATION_VIEW_DOCUMENTS
			]
		}
	];
};

// the value type may be string , date string, [string, string...]
// in this method we format value based on type and return it as string
export const formatProcessLogValueBasedOnType = ({
	value,
	locale,
	t
}: {
	value: string;
	locale: string;
	t: ITranslateFunction;
}): string | undefined => {
	return isValidDateString({dateString: value || ''})
		? formatDate({dateString: value, locale})
		: convertArrayToString({value, t});
};
