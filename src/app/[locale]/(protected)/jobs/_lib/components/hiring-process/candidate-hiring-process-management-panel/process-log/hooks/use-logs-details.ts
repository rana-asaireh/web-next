import {useState, useEffect} from 'react';
import {IProcessLogComment} from '../models/process-logs.interface';
import {PROCESS_LOG_FILE_ACTIONS} from '@jobs/_lib/constants/hiring-process';
import {TranslationValues, useLocale} from 'next-intl';
import {formatProcessLogValueBasedOnType} from '@jobs/_lib/utils/process-logs';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@bloovo/web-core/inputs';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {ITranslations} from '@bloovo/web-core/ui';
import {getFieldTranslation, convertArrayToString} from '@bloovo/web-core/utils';

export const useLogsDetails = ({
	log,
	fullName,
	jobTitle,
	stageName,
	companyName,
	createdBy,
	t
}: {
	log: IProcessLogComment | undefined;
	fullName?: string;
	companyName?: string;
	jobTitle?: string;
	stageName?: string;
	createdBy?: string;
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

	const {action, details, source, destination} = log ?? {};

	const {data} = useKbFetch<string>({
		url: `${API_LINKS.FILE_UPLOAD}/${details?.value}`,
		shouldHitApi: !!(log && details && action && PROCESS_LOG_FILE_ACTIONS.includes(action))
	});

	useEffect(() => {
		if (data) {
			setDocument({url: data});
		}
	}, [data]);

	if (!log) {
		return {
			document,
			getActionText: () => ''
		};
	}

	const logSource = getFieldTranslation({
		field: source,
		locale
	});
	const logDestination = getFieldTranslation({
		field: destination,
		locale
	});

	// Data replacements based on log details
	const processLogActionsValues = {
		candidate_name: fullName || '',
		job_title: jobTitle || '',
		stageName: stageName || '',
		value: formatProcessLogValueBasedOnType({
			value: details?.value as string,
			locale,
			t
		}),
		name: convertArrayToString({value: details?.name, t}),
		rejection_reason: details?.reason,
		company_name: companyName,
		createdBy: createdBy || companyName || ''
	};

	// Handle translations with dynamic replacements
	const getActionText = () => {
		// Define available actions
		const processLogActions: Record<string, () => string> = {
			moved_from: () => `${t('moved_from')} ${logSource} ${t('to')} ${logDestination}`
		};

		if (processLogActions[action as keyof typeof processLogActions]) {
			return processLogActions[action as keyof typeof processLogActions]();
		}

		return t(action as string, processLogActionsValues as TranslationValues);
	};

	return {
		document,
		getActionText
	};
};
