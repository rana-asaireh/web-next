import type {
	IDashboardProcessLogEntry,
	IDashboardProcessLogComment,
	IProcessLogPayloadEntry,
	IResolveProcessLogCommentProps,
	IResolveProcessLogCommentResult
} from '@dashboard/_lib/models/dashboard-activities.interface';
import {isProcessLogDocumentComment} from '@dashboard/_lib/utils/dashboard-activities';
import {formatDate, getFieldTranslation, getMeridiemTime} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const resolveProcessLogEntry = ({
	entry,
	locale,
	t
}: {
	entry: IDashboardProcessLogEntry;
	locale: string;
	t: ITranslateFunction;
}): {
	stageName: string;
	movedLabel: string;
	creatorName: string | null;
} => {
	const stageName = getFieldTranslation({field: entry.stage, locale}) || entry.stage?.name || '';
	const movedLabel = entry.moved_back ? t('moved_back_to') : t('moved_to');
	const {first_name, last_name, full_name, delegatee} = entry.created_by ?? {};
	const creatorName =
		delegatee?.full_name ?? full_name ?? (first_name ? `${first_name} ${last_name ?? ''}`.trim() : null);

	return {stageName, movedLabel, creatorName};
};

export const resolveProcessLogReason = ({
	reason,
	t
}: {
	reason: IDashboardProcessLogComment['reason'];
	t: ITranslateFunction;
}): string | undefined => {
	if (!reason) return undefined;

	return reason.startsWith('talent_acquisition.') && !reason.includes(' ')
		? t(reason.replace('talent_acquisition.', '').toLowerCase() as Parameters<typeof t>[0])
		: reason;
};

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
}: IResolveProcessLogCommentProps): IResolveProcessLogCommentResult => {
	const commentBy = by?.full_name ?? delegatee?.full_name ?? by?.first_name;
	const translationValues = {stageName, candidate_name: fullName, job_title: jobTitle ?? ''};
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

			if (word.startsWith('job_seeker.') && !word.includes(' ')) {
				const key = word.slice('job_seeker.'.length);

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

	processLogs.forEach(({comments, stage, created_by, created_at, moved_back}) => {
		const stageName = stage?.translations?.[lang]?.name ?? stage?.name ?? '';
		const movedLabel = moved_back ? 'Moved back to' : 'Moved to';
		const creatorName =
			created_by?.full_name ??
			(created_by?.first_name ? `${created_by.first_name} ${created_by.last_name ?? ''}`.trim() : '');

		result.push({
			is_stage: true,
			action: `${movedLabel} ${stageName}`,
			action_by: creatorName,
			date: created_at ? formatDate({dateString: created_at, locale: lang}) : '',
			time: created_at ? getMeridiemTime({date: created_at, locale: lang as LanguagesAbbreviations}) : '',
			file: ''
		});

		(comments ?? []).forEach(({by, delegatee, at, comment, reason}) => {
			const commentBy = by?.full_name ?? delegatee?.full_name ?? '';

			result.push({
				is_stage: false,
				action: (comment ?? []).join(' '),
				action_by: commentBy,
				date: at ? formatDate({dateString: at, locale: lang}) : '',
				time: at ? getMeridiemTime({date: at, locale: lang as LanguagesAbbreviations}) : '',
				file: reason ?? ''
			});
		});
	});

	return result;
};
