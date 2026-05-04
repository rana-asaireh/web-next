import {ACTIVITY_TRANSLATION_KEYS} from '@dashboard/_lib/constants/constants';
import {PROCESS_LOG_DOCUMENT_COMMENT_KEYS} from '@dashboard/_lib/constants/dashboard-jobs-analytics.constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IDashboardActivity} from '@dashboard/_lib/models/dashboard-activities.interface';

export const resolveActivityStageName = ({rawStageName, t}: {rawStageName: string; t: ITranslateFunction}): string =>
	rawStageName.includes(' ') || !rawStageName
		? rawStageName
		: t(rawStageName.toLowerCase(), {defaultValue: rawStageName});

export const buildActivityTranslationValues = ({
	activity,
	lang,
	stageName
}: {
	activity: IDashboardActivity;
	lang: string;
	stageName: string;
}): {candidate_name: string; job_title: string; stageName: string; createdBy: string} => {
	const {job_application, createdBy, comments} = activity;
	const {jobseeker, job_post} = job_application ?? {};
	const {translations, basic_details} = job_post ?? {};
	const {fullName, companyName} = createdBy ?? {};
	const {by, delegatee} = comments ?? {};

	return {
		candidate_name: jobseeker?.fullName || '',
		job_title: translations?.[translations?.[lang] ? lang : 'EN']?.title || basic_details?.title || '',
		stageName,
		createdBy: fullName || companyName || by?.full_name || delegatee?.full_name || ''
	};
};

export const buildActivityDisplayText = ({
	actionText,
	commentText,
	actorName,
	byLabel
}: {
	actionText: string | undefined;
	commentText: string;
	actorName: string | undefined;
	byLabel: string;
}): string => {
	const baseText = actionText || commentText;

	if (!actorName || !baseText) return baseText;

	return baseText.toLowerCase().includes(actorName.toLowerCase()) ? baseText : `${baseText} ${byLabel} ${actorName}`;
};

export const isProcessLogDocumentComment = ({commentWords}: {commentWords: string[]}): boolean =>
	commentWords.some(
		(word) =>
			word.startsWith('talent_acquisition.') &&
			PROCESS_LOG_DOCUMENT_COMMENT_KEYS.has(word.slice('talent_acquisition.'.length))
	);

export const resolveActivityCommentText = ({
	commentParts,
	getTranslatedComment
}: {
	commentParts: string[];
	getTranslatedComment: (part: string) => string;
}): string =>
	commentParts
		.map((part) => {
			const cleanPart = part
				.replace('talent_acquisition.', '')
				.replace('inviews.', '')
				.replace('job_seeker.', '');
			const isKey =
				((part.startsWith('talent_acquisition.') ||
					part.startsWith('inviews.') ||
					part.startsWith('job_seeker.')) &&
					!cleanPart.includes(' ')) ||
				ACTIVITY_TRANSLATION_KEYS.includes(cleanPart.toLowerCase());

			return isKey ? getTranslatedComment(cleanPart) : cleanPart;
		})
		.join(' ');
