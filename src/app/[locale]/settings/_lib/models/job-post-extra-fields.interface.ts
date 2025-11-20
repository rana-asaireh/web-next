import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {IInputBuilderData} from './input-builder/input-builder.interface';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';

export interface IJobPostExtraFieldsResponse extends IElasticResponse {
	docs: IInputBuilderData[];
}

export interface IUseJobPostExtraFieldsActionsReturn {
	jobPostExtraFieldsActions: (params: {id?: string}) => FormActionHandlers;
	onClickEditButton: (params: {item: IKbListCardItem}) => void;
	onClickDeleteButton: (params: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
	onClickAddButton: () => void;
	isLoading: boolean;
}
