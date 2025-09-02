import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {IElasticHit} from './lookups.interface';

type BaseLookupFormProps = {
	normalizeLookupValue?: string;
	title?: string;
	opened: boolean;
	isDragList?: boolean;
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
	SubmitFormComponent: React.ComponentType<{schemaForm: InputSchema[]}>;
};

export type AddLookupFormProps = BaseLookupFormProps;
export type EditLookupFormProps = BaseLookupFormProps & {item: IElasticHit};
