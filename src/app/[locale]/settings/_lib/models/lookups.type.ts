import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {ILookup} from './lookups.interface';

type BaseLookupFormProps = {
	normalizeLookupValue?: string;
	title?: string;
	opened: boolean;
	lookupType: string;
	t: ITranslateFunction;
	close: () => void;
	formInputsSchema: ({
		t,
		lookupType
	}: {
		t: ITranslateFunction;
		lookupType: string;
	}) => InputSchema[];
	SubmitLookupFormComponent: React.ComponentType<{schemaForm: InputSchema[]}>;
};

export type AddLookupFormProps = BaseLookupFormProps & {
	modalHeaderTranslationKey?: string;
};
export type EditLookupFormProps = BaseLookupFormProps & {item: ILookup};
