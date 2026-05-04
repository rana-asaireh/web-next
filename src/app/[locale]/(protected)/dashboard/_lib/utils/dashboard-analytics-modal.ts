import React from 'react';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {IModalColumnDef} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import {DropdownApiData, DropdownItem} from '@dashboard/_lib/models/dashboard.type';
import {formatDate} from '@bloovo/web-core/utils';

export const buildModalTableRows = ({
	rows,
	resolvedColumns,
	locale
}: {
	rows: Record<string, unknown>[];
	resolvedColumns: IModalColumnDef[];
	locale: string;
}): {key: string; value: React.ReactNode}[][] | undefined => {
	if (!rows.length) return undefined;

	return rows.map((row) =>
		resolvedColumns.map(({key, render, isDate}) => {
			if (render) {
				return {key, value: render(row, locale)};
			}
			let text = String(row[key] ?? '');

			if (isDate && text) {
				text = formatDate({dateString: text, locale: locale.toUpperCase()});
			}

			return {
				key,
				value: React.createElement(KbTruncatedText, {
					tooltipText: text || '—',
					textSchema: {size: 'md', c: 'misc.4', maw: 180},
					children: text || '—'
				})
			};
		})
	);
};

export const mapDropdownOptions = ({
	data,
	locale,
	useLabelAsValue = false,
	translateLabel = false,
	t
}: {
	data: unknown;
	locale: string;
	useLabelAsValue?: boolean;
	translateLabel?: boolean;
	t?: (key: string) => string;
}): {id: string; value: string; label: string}[] => {
	const rawData = data as DropdownApiData | undefined;
	const list: DropdownItem[] = Array.isArray(rawData) ? rawData : (rawData as {docs?: DropdownItem[]})?.docs || [];

	return list.map((item, index) => {
		const itemRecord = item && typeof item === 'object' ? (item as Record<string, unknown>) : null;
		const {
			_id,
			id: itemId,
			value: itemValue,
			basic_details,
			job_title,
			title,
			name,
			label: itemLabel
		} = itemRecord ?? {};
		const id =
			(_id as string) ??
			(itemId as string) ??
			(itemValue as string) ??
			(typeof item === 'string' ? item : `opt-${index}`);

		const labelValue =
			typeof item === 'string'
				? item
				: getFieldTranslation({
						field: itemRecord as Record<string, unknown>,
						translationKey: 'job_title',
						locale
					}) ||
					((basic_details as Record<string, unknown>)?.title as string) ||
					(job_title as string) ||
					(title as string) ||
					(name as string) ||
					(itemLabel as string) ||
					String(id);

		const label = translateLabel && t ? t(labelValue) : labelValue;

		return {
			id,
			value: useLabelAsValue ? label : ((itemValue as string) ?? (typeof item === 'string' ? item : id)),
			label
		};
	});
};
