import {IKbPrimaryFiltersSchema, IKbButton} from '@bloovo/web-core/ui';

export interface IKbDrawerFilterWrapperProps {
	filterSchema: IKbPrimaryFiltersSchema[];
	apiLink: string;
	searchParamsUrl: Record<string, string | string[]>;
	buttonSchema?: IKbButton;
}
