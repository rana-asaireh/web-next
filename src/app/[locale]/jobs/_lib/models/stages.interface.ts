import {ITranslations} from '@core/ui/components/models/translation.interface';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {PRE_OFFER_STATUS} from '@jobs/_lib/constants/constants';

export interface IStage {
	_id: string;
	stage: IStageClone;
}

export interface IStageClone {
	_id: string;
	createdAt: string;
	updatedAt: string;
	name: string;
	translations: ITranslations;
	fixed: boolean;
	order: number;
	jobPost: string;
	action?: IAction;
	applicantsCount: number;
	categories: ICategory[];
	updatedBy?: string;
}

export interface IAction {
	_id: string;
	createdAt: string;
	updatedAt: string;
	name: string;
	translations: ITranslatedEntity;
}

export interface ICategory {
	_id: string;
	createdAt: string;
	updatedAt: string;
	createdBy: string;
	name: string;
	stage: string;
	checklists: IChecklist[];
}

export interface ICreatedBy {
	_id: string;
	email: string;
	companyName: string;
	at: string;
}

export interface IChecklist {
	_id: string;
	createdAt: string;
	updatedAt: string;
	createdBy: string;
	name: string;
	stage: string;
	category: string;
	requiredField: boolean;
	firstLevelIncharge: string[];
	secondLevelIncharge: string[];
	inputDefinition: InputDefinition;
	documentUpload: DocumentUpload;
	twoWayUpload: boolean;
	updatedBy?: string;
	actions: IChecklistAction[];
	status: keyof typeof PRE_OFFER_STATUS;
	approvers: string[];
	response?: {
		accepted: boolean;
		reason?: string;
	};
}

export type InputDefinition = InputSchema & {config: Record<string, unknown>};

export interface Option {
	option: string;
	withComment: boolean;
	withCheckbox: boolean;
}

export interface DocumentUpload {
	file: string;
	checked: boolean;
	_id: string;
	at: string;
}

export interface IUpdatedBy {
	id: string;
	email: string;
	companyName: string;
	name?: string;
	at: string;
	_id: string;
}

export interface IChecklistAction extends IAction {
	value?: unknown;
	by: IUpdatedBy;
}
