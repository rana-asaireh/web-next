import {getFieldTranslation} from '@bloovo/web-core/utils';

type DropdownItem = string | Record<string, unknown>;
type DropdownApiData = DropdownItem[] | {docs?: DropdownItem[]};

export const mapDropdownOptions = ({
	data,
	locale
}: {
	data: unknown;
	locale: string;
}): {id: string; value: string; label: string}[] => {
	const rawData = data as DropdownApiData | undefined;
	const list: DropdownItem[] = Array.isArray(rawData) ? rawData : (rawData as {docs?: DropdownItem[]})?.docs || [];

	return list.map((item, index) => {
		const itemRecord = item && typeof item === 'object' ? (item as Record<string, unknown>) : null;
		const id =
			(itemRecord?._id as string) ??
			(itemRecord?.id as string) ??
			(typeof item === 'string' ? item : `opt-${index}`);

		const label =
			typeof item === 'string'
				? item
				: getFieldTranslation({
						field: itemRecord as Record<string, unknown>,
						translationKey: 'job_title',
						locale
					}) ||
					((itemRecord?.basic_details as Record<string, unknown>)?.title as string) ||
					(itemRecord?.job_title as string) ||
					(itemRecord?.title as string) ||
					(itemRecord?.name as string) ||
					(itemRecord?.label as string) ||
					String(id);

		return {
			id,
			value: typeof item === 'string' ? item : id,
			label
		};
	});
};
