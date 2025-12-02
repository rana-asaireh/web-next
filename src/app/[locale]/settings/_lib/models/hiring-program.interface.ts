import {ITranslateFunction} from '@bloovo/web-core/models';
import {IElasticResponse, IKbListCardItem, IKbListSecondaryCardActions} from '@bloovo/web-core/ui';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';

export interface IStageTemplate {
	_id: string;
	name: string;
	name_ar?: string;
	name_en?: string;
}

export interface IHiringProgram {
	_id: string;
	name: string;
	name_ar: string;
	name_en: string;
	internal_hiring: boolean;
	stage_template?: IStageTemplate;
	deleted: boolean;
	created_at: string;
	updated_at: string;
}

export interface IHiringProgramList extends IElasticResponse {
	docs: IHiringProgram[];
}

export interface IHiringProgramHeaderActionsProps {
	onClickCreateButton: () => void;
}

export interface IUseHiringProgramListReturn {
	hiringProgramListData: IHiringProgramList | undefined;
	isLoadingHiringProgramList: boolean;
	hiringProgramListError: Error | null;
}

export interface IUseHiringProgramActionsReturn {
	hiringProgramActions: ({id}: {id?: string}) => FormActionHandlers;
	onClickEditButton: ({item}: {item: IKbListCardItem}) => void;
	onClickDeleteButton: (params: {actionType: string; item: IKbListCardItem}) => Promise<void>;
	onClickCreateButton: () => void;
	isLoading: boolean;
}

export interface IHiringProgramCardProps {
	item: IHiringProgram;
	onClickEdit: ({item}: {item: IKbListCardItem}) => void;
}

export interface IUseHiringProgramCardActionsParams {
	item: IHiringProgram;
}

export interface IUseHiringProgramCardActionsReturn {
	actionsItem: IKbListSecondaryCardActions['item'];
	t: ITranslateFunction;
	handleClickEdit: () => void;
	handleClickDeleteOrRestore: (actionType: 'delete' | 'restore') => Promise<void>;
}

export interface IHiringProgramFormData {
	name_en: string;
	name_ar: string;
	internal_hiring: boolean;
	stage_template?: string;
}

export interface IUseHiringProgramFormProps {
	hiringProgramId?: string;
}
