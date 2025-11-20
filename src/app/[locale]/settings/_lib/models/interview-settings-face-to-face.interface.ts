import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {IInputBuilderData} from './input-builder/input-builder.interface';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';

export interface IInterviewFaceToFaceResponse extends IElasticResponse {
	docs: IInputBuilderData[];
}

export interface IUseFaceToFaceInterviewActionsReturn {
	faceToFaceInterviewActions: (params: {id?: string}) => FormActionHandlers;
	onClickEditButton: ({item}: {item: IKbListCardItem}) => void;
	onClickDeleteButton: ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
	onClickCreateButton: () => void;
	isLoading: boolean;
}
