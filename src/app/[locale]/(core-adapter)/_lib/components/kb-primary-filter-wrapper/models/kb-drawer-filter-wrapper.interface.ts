import {InputSchema, IKbButton} from '@bloovo/web-core/ui';

export interface IKbDrawerFilterWrapperProps {
	filterSchema: InputSchema[];
	apiLink: string;
	searchParamsUrl: Record<string, string | string[]>;
	buttonSchema?: IKbButton;
	updateOnSubmit?: boolean;
	filterStaticSearchParams?: {
		[key: string]: string;
	};
}
