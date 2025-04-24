import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {ITranslateFunction} from '@core/models/translation.interface';

const useSubmitJobSkills = (): {
	// Used to get the name of field that is used in useFieldArray({name: 'skills'});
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
		key,
		t
	}: {
		schema?: InputSchema;
		index: number;
		key: string;
		t: ITranslateFunction;
	}): InputSchema => {
		const SKILL_KEY = 'skill';
		const FIELD_ARRAY_KEY = 'skills';

		return {
			...schema,
			name: `skills.${index}.${key}`,
			validations: [
				{
					rule: 'dependentFieldRequired',
					message: t('required_validation'),
					matchField:
						key === SKILL_KEY
							? `skills.${index}.level`
							: `skills.${index}.skill`
				}
			],
			...(key === SKILL_KEY
				? {
					fieldArray: {
						fieldArrayKey: FIELD_ARRAY_KEY,
						targetedKey: SKILL_KEY
					}
				}
				: {})
		};
	};

	return {
		getFieldArray
	};
};

export default useSubmitJobSkills;
