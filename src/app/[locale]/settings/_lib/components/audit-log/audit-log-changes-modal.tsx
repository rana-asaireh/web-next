'use client';

import React, {useState, useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {
	IAuditLogChangesModalProps,
	ILogChangeItem
} from '@settings/_lib/models/audit-log.interface';
import {formatDate} from '@bloovo/web-core/utils';
import {KbModal} from '@bloovo/web-core/ui';
import AuditLogChangesModalFooter from './audit-log-changes-modal-footer';
import AuditLogChangesBody from './audit-log-changes-body';

const AuditLogChangesModal: React.FC<IAuditLogChangesModalProps> = ({
	opened,
	onClose,
	auditLog,
	isLoading = false,
	allowedUserTypes
}) => {
	const t = useTranslations('audit_log');
	const [modelChanges, setModelChanges] = useState<ILogChangeItem[]>([]);

	useEffect(() => {
		if (auditLog?.changes) {
			formatChanges(auditLog.changes);
		}
	}, [auditLog]);

	const formatChanges = (changes: {
		before: {[key: string]: string | Date | boolean | number | undefined};
		after: {[key: string]: string | Date | boolean | number | undefined};
	}) => {
		const formattedChanges: ILogChangeItem[] = [];

		if (!changes.before) {
			changes.before = {};
		}
		if (!changes.after) {
			changes.after = {};
		}

		const keys = new Set([
			...Object.keys(changes.before),
			...Object.keys(changes.after)
		]);

		keys.forEach((key) => {
			const indexes = key
				.match(/_[0-9]+/g)
				?.map((val) => val.replace('_', ''));

			if (
				(changes.before[key] === undefined ||
					changes.before[key] === null ||
					changes.before[key] === '') &&
				(changes.after[key] === undefined ||
					changes.after[key] === null ||
					changes.after[key] === '')
			) {
				return;
			} else if (
				(changes.before[key] === undefined ||
					changes.before[key] === null) &&
				changes.after[key] !== undefined &&
				changes.after[key] !== null
			) {
				addChange(
					{
						mode: 'added',
						key,
						before: formatDateValue(changes.before[key]),
						after: formatDateValue(changes.after[key]),
						indexes
					},
					formattedChanges
				);
			} else if (
				(changes.after[key] === undefined ||
					changes.after[key] === null) &&
				changes.before[key] !== undefined &&
				changes.before[key] !== null
			) {
				addChange(
					{
						mode: 'removed',
						key,
						before: formatDateValue(changes.before[key]),
						after: formatDateValue(changes.after[key]),
						indexes
					},
					formattedChanges
				);
			} else if (changes.before[key] !== changes.after[key]) {
				addChange(
					{
						mode: 'modified',
						key,
						before: formatDateValue(changes.before[key]),
						after: formatDateValue(changes.after[key]),
						indexes
					},
					formattedChanges
				);
			}
		});

		setModelChanges(formattedChanges);
	};

	const formatDateValue = (
		data: string | number | boolean | Date | undefined | null
	): string | number | boolean | Date | undefined | null => {
		if (
			typeof data === 'string' &&
			/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(data)
		) {
			return formatDate({
				dateString: new Date(data),
				locale: 'en'
			});
		}
		if (data instanceof Date) {
			return formatDate({
				dateString: data,
				locale: 'en'
			});
		}

		return data;
	};

	const addChange = (
		change: ILogChangeItem,
		changesArray: ILogChangeItem[]
	) => {
		change.key = change.key.replace(/_[0-9]+/g, '');
		changesArray.push(change);
	};

	return (
		<KbModal
			opened={opened}
			setOpened={(opened) => !opened && onClose()}
			onCloseModal={onClose}
			allowedUserTypes={allowedUserTypes}
			modalSchema={{
				title: t('changes'),
				size: 'lg',
				footer: () => (
					<AuditLogChangesModalFooter onCloseModal={onClose} />
				)
			}}
		>
			<AuditLogChangesBody
				isLoading={isLoading}
				auditLog={auditLog}
				modelChanges={modelChanges}
			/>
		</KbModal>
	);
};

export default AuditLogChangesModal;
