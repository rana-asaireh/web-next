import type {
	IDashboardProcessLogEntry,
	IProcessLogPayloadEntry
} from '@dashboard/_lib/models/dashboard-activities.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {PROCESS_LOG_DOCUMENT_COMMENT_KEYS} from '@dashboard/_lib/constants/dashboard-jobs-analytics.constants';

export const isProcessLogDocumentComment = ({commentWords}: {commentWords: string[]}): boolean =>
	commentWords.some(
		(word) =>
			word.startsWith('talent_acquisition.') &&
			PROCESS_LOG_DOCUMENT_COMMENT_KEYS.has(word.slice('talent_acquisition.'.length))
	);

export const resolveProcessLogComment = ({
	by,
	delegatee,
	commentWords,
	reason,
	stageName,
	fullName,
	jobTitle,
	t,
	type
}: {
	by?: {full_name?: string; first_name?: string};
	delegatee?: {full_name?: string};
	commentWords: string[];
	reason?: string;
	stageName: string;
	fullName?: string;
	jobTitle?: string;
	t: ITranslateFunction;
	type?: string;
}): {
	commentBy: string | undefined;
	commentText: string;
	hasDocument: boolean;
	isRejectionReason: boolean;
	isAcceptReason: boolean;
} => {
	const commentBy = by?.full_name ?? delegatee?.full_name ?? by?.first_name;
	const translationValues = {stageName, candidate_name: fullName ?? '', job_title: jobTitle ?? ''};
	let commentText = commentWords
		.map((word) => {
			if (word.startsWith('talent_acquisition.') && !word.includes(' ')) {
				const key = word.slice('talent_acquisition.'.length);

				return t(key, translationValues);
			}

			if (word.startsWith('inviews.') && !word.includes(' ')) {
				const key = word.slice('inviews.'.length);

				return t(key, {...translationValues, defaultValue: key});
			}

			return word;
		})
		.join(' ');

	if (type === 'team_feeds') {
		commentText = `${t('team_feeds')}: ${commentText}`;
	}

	const hasDocument = isProcessLogDocumentComment({commentWords}) && !!reason;
	const isRejectionReason = !hasDocument && !!reason;
	const isAcceptReason = isRejectionReason && type === 'accept_offer';

	return {commentBy, commentText, hasDocument, isRejectionReason, isAcceptReason};
};

export const buildProcessLogPayload = ({
	processLogs,
	locale
}: {
	processLogs: IDashboardProcessLogEntry[];
	locale: string;
}): IProcessLogPayloadEntry[] => {
	const lang = locale.toUpperCase();
	const result: IProcessLogPayloadEntry[] = [];

	processLogs.forEach((entry) => {
		const stageName = entry.stage?.translations?.[lang]?.name ?? entry.stage?.name ?? '';
		const movedLabel = entry.moved_back ? 'Moved back to' : 'Moved to';
		const creatorName =
			entry.created_by?.full_name ??
			(entry.created_by?.first_name
				? `${entry.created_by.first_name} ${entry.created_by.last_name ?? ''}`.trim()
				: '');

		const entryDate = entry.created_at ? new Date(entry.created_at) : null;
		result.push({
			is_stage: true,
			action: `${movedLabel} ${stageName}`,
			action_by: creatorName,
			date: entryDate ? entryDate.toLocaleDateString('en-GB') : '',
			time: entryDate ? entryDate.toLocaleTimeString('en-GB', {hour: '2-digit', minute: '2-digit'}) : '',
			file: ''
		});

		(entry.comments ?? []).forEach((comment) => {
			const commentBy = comment.by?.full_name ?? comment.delegatee?.full_name ?? '';
			const commentDate = comment.at ? new Date(comment.at) : null;
			result.push({
				is_stage: false,
				action: (comment.comment ?? []).join(' '),
				action_by: commentBy,
				date: commentDate ? commentDate.toLocaleDateString('en-GB') : '',
				time: commentDate ? commentDate.toLocaleTimeString('en-GB', {hour: '2-digit', minute: '2-digit'}) : '',
				file: comment.reason ?? ''
			});
		});
	});

	return result;
};
