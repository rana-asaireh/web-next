import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbListCardItem, InputSchema} from '@bloovo/web-core/ui';

type BaseLookupFormProps = {
	opened: boolean;
	t: ITranslateFunction;
	close: () => void;
	formInputsSchema: ({t}: {t: ITranslateFunction}) => InputSchema[];
	SubmitFormComponent: React.ComponentType<{schemaForm: InputSchema[]}>;
};

export type AddLookupFormProps = BaseLookupFormProps;
export type EditLookupFormProps = BaseLookupFormProps & {item: IKbListCardItem};
