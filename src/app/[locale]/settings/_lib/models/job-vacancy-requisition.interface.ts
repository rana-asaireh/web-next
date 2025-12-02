import {IKbModalSchema} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';
import {JobVacancyRequisitionStructureType} from './job-vacancy-requisition.type';

export interface IUseJobVacancyRequisitionModal {
	opened: boolean;
	loading: boolean;
	jobVacancyRequisitionOrgStructureTypeModalSchema: IKbModalSchema;
	open: () => void;
	close: () => void;
	handleCardClick: ({type}: {type: JobVacancyRequisitionStructureType}) => void;
	handleConfirm: () => void;
	handleCancel: () => Promise<void>;
}
export interface IUseJobVacancyRequisitionApproversSubmissionReturn {
	shouldShowApproversListTitle: boolean;
	isUpdateDisabled: boolean;
	isLoading: boolean;
	onSubmitJobRequisitionApprovers: (data: FieldValues) => Promise<void>;
}
export interface IUseJobVacancyRequisitionApproversCounterReturn {
	value: number;
	handleIncrement: ({incrementHandler}: {incrementHandler: () => void}) => void;
	handleDecrement: ({decrementHandler}: {decrementHandler: () => void}) => void;
}

export interface IUseJobVacancyRequisitionApproversListReturn {
	fields: Record<'id', string>[];
	approversCount: number;
}

export interface IUseOfferRequisitionApproversSubmissionReturn {
	isUpdateDisabled: boolean;
	shouldShowApproversListTitle: boolean;
	isLoading: boolean;
	onSubmitOfferRequisitionApprovers: (data: FieldValues) => Promise<void>;
}
