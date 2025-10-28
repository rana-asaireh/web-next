import {InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const useSubmitCreiterisItem = (): {
	getFieldArray: ({
		schema,
		index,
		key,
		t
	}: {
		schema?: InputSchema;
		index: number;
		key: string;
		t: ITranslateFunction;
	}) => InputSchema;
} => {
	const getFieldArray = ({
		schema,
		index,
		key
	}: {
		schema?: InputSchema;
		index: number;
		key: string;
		t: ITranslateFunction;
	}): InputSchema => {
		const keyName = `criteria.${index}.${key}`;

		return {
			...schema,
			name: keyName
		};
	};

	return {getFieldArray};
};
