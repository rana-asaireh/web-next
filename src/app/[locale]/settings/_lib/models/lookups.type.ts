import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbListCardItem} from '@bloovo/web-core/ui';

type BaseLookupFormProps = {
	opened: boolean;
	t: ITranslateFunction;
	close: () => void;
};

export type AddLookupFormProps = BaseLookupFormProps;
export type EditLookupFormProps = BaseLookupFormProps & {item: IKbListCardItem};
