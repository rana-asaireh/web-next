import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {useFormContext} from 'react-hook-form';

const useSubmitJobSkills = (): {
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
	syncFieldState: ({index, key}: {index: number; key: string}) => void;
} => {
	const {getValues, setValue} = useFormContext();

	// Used to get the name of field that is used in useFieldArray({name: 'skills'});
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

	// This function is used to sync the state of the field with the form values.
	// It ensures that the field value is updated in the form context when the input changes.
	const syncFieldState = ({index, key}: {index: number; key: string}) => {
		const keyName = `skills.${index}.${key}`;
		const keyValue = getValues(keyName) || '';
		setValue(keyName, keyValue);
	};

	return {
		getFieldArray,
		syncFieldState
	};
};

export default useSubmitJobSkills;
