import type {
	IDashboardProcessLogEntry,
	IProcessLogPayloadEntry
} from '@dashboard/_lib/models/dashboard-activities.interface';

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
