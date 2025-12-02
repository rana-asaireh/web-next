import {IOfferLetterFormValues, IOffersLetterItem} from '@settings/_lib/models/offer-letter.interface';

export const transformOfferItemData = (source: IOffersLetterItem): IOfferLetterFormValues => {
	const result: IOfferLetterFormValues = {
		name: source.name,
		content: source.content
	};

	for (const item of source.salary_scale_units ?? []) {
		const level = item?.level;
		const key = level?.name ?? level?._id ?? item?.name ?? item?._id ?? undefined;

		if (!key) continue;

		let value: string | null = null;

		const units = level?.units;
		if (Array.isArray(units) && units.length > 0) {
			value = units.includes(item._id) ? item._id : units[0];
		} else {
			value = item._id;
		}

		if (value != null) result[key] = value;
	}

	return result;
};
