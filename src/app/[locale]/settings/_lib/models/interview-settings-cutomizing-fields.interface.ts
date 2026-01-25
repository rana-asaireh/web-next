import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {IInputBuilderData} from './input-builder/input-builder.interface';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {UseFormReturn} from 'react-hook-form';

export interface IInterviewExtraFieldsResponse extends IElasticResponse {
	docs: IInputBuilderData[];
}

export interface IUseInterviewCustomizingFieldsActionsReturn {
	interviewCustomizingActions: (params: {id?: string}) => FormActionHandlers;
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

export interface IUseInterviewCustomizingFieldsFormReturn {
	isLoading: boolean;
	isUpdateMode: boolean;
	title: string;
	submitLabel: string;
	onSubmit: (data: IInputBuilderData) => Promise<void>;
	methods: UseFormReturn<IInputBuilderData>;
}
