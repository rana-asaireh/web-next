import {IOfferLetterFormValues, IOffersLetterItem} from '@settings/_lib/models/offer-letter.interface';

export const transformOfferItemData = (source: IOffersLetterItem): IOfferLetterFormValues => {
	const result = {
		name: source.name,
		content: source.content
	} as IOfferLetterFormValues;

	const units = source.salary_scale_units || [];

	units.forEach((item) => {
		// pick a stable key for the level (use level.name if available)
		const level = item?.level || {};
		const key = level?.name || level?._id || item?.name || item?._id;
		// choose value:
		// 1) prefer the salary_scale_unit._id if it is included in level.units
		// 2) otherwise prefer the first id in level.units
		// 3) otherwise fallback to the salary_scale_unit._id
		let value = null;
		if (Array.isArray(level.units) && level.units.length > 0) {
			if (item._id && level.units.includes(item._id)) {
				value = item._id;
			} else {
				value = level.units[0];
			}
		} else {
			value = item._id;
		}

		// assign to result using the level name as key (safe for duplicates — last wins)
		result[key] = value;
	});
	Object.keys(result).forEach((k) => {
		if (result[k] === null) delete result[k];
	});

	return result;
};
