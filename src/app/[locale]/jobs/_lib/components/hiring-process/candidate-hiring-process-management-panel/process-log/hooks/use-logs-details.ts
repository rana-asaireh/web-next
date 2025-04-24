import {useState, useEffect} from 'react';
import {IProcessLogComment} from '../models/process-logs.interface';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {PROCESS_LOG_FILE_ACTIONS} from '@jobs/_lib/constants/hiring-process';
import {useLocale} from 'next-intl';
import {formatProcessLogValueBasedOnType} from '@jobs/_lib/utils/process-logs';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {API_LINKS} from '@/core/ui/components/jb-inputs/jb-file-input/constants/api';
import {convertArrayToString, getNameTranslation} from '@/core/utils/general';
import {ITranslations} from '@core/ui/components/models/translation.interface';

export const useLogsDetails = ({
	log,
	fullName,
	jobTitle,
	companyName,
	t
}: {
	log: IProcessLogComment;
	fullName?: string;
	companyName?: string;
	jobTitle?: string;
	t: ITranslateFunction;
}): {
	document: {
		url: string | undefined;
	};
	getActionText: () => string;
} => {
	const locale = useLocale().toUpperCase() as keyof ITranslations;
	const [document, setDocument] = useState<{
		url: string | undefined;
	}>({url: undefined});
	const {action, details, source, destination} = log;
	const logSource = getNameTranslation({
		field: source,
		locale
	});
	const logDestination = getNameTranslation({
		field: destination,
		locale
	});

	const {data} = useJbFetch<string>({
		url: `${API_LINKS.FILE_UPLOAD}/${details?.value}`,
		shouldHitApi: !!(details && PROCESS_LOG_FILE_ACTIONS.includes(action))
	});

	useEffect(() => {
		if (data) {
			setDocument({url: data});
		}
	}, [data]);

	// Data replacements based on log details
	const processLogActionsValues = {
		candidate_name: fullName,
		job_title: jobTitle,
		value: formatProcessLogValueBasedOnType({
			value: details?.value as string,
			locale,
			t
		}),
		name: convertArrayToString({value: details?.name, t}),
		rejection_reason: details?.reason,
		company_name: companyName
	};

	// Handle translations with dynamic replacements
	const getActionText = () => {
		// Define available actions
		const processLogActions: Record<string, () => string> = {
			moved_from: () =>
				`${t('moved_from')} ${logSource} ${t('to')} ${logDestination}`
		};

		if (processLogActions[action as keyof typeof processLogActions]) {
			return processLogActions[
				action as keyof typeof processLogActions
			]();
		}

		return t(action, processLogActionsValues);
	};

	return {
		document,
		getActionText
	};
};
