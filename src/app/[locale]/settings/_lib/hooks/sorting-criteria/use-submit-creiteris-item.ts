import {InputSchema} from '@bloovo/web-core/ui';
import {
	ISortingCriteriaGetFieldsProps,
	ISortingCriteriaSubmitProps
} from '@settings/_lib/models/sorting-criteria.interface';

export const useSubmitCreiterisItem = (): ISortingCriteriaSubmitProps => {
	const getFieldArray = ({
		schema,
		index,
		key
	}: ISortingCriteriaGetFieldsProps): InputSchema => {
		const keyName = `criteria.${index}.${key}`;

		return {
			...schema,
			name: keyName
		};
	};

	return {getFieldArray};
};
