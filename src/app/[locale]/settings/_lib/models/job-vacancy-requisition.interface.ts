import {IKbModalSchema} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';

export interface IUseJobVacancyRequisitionModal {
	opened: boolean;
	loading: boolean;
	modalSchema: IKbModalSchema;
	open: () => void;
	close: () => void;
	handleCardClick: ({type}: {type: string}) => void;
	handleConfirm: () => void;
	handleCancel: () => Promise<void>;
}
export interface IUseJobVacancyRequisitionApproversSubmissionReturn {
	shouldShowApproversListTitle: boolean;
	isUpdateDisabled: boolean;
	isLoading: boolean;
	onSubmitApprovers: (data: FieldValues) => Promise<void>;
}
export interface IUseJobVacancyRequisitionApproversCounterReturn {
	value: number;
	handleIncrement: ({
		incrementHandler
	}: {
		incrementHandler: () => void;
	}) => void;
	handleDecrement: ({
		decrementHandler
	}: {
		decrementHandler: () => void;
	}) => void;
}

export interface IUseJobVacancyRequisitionApproversListReturn {
	fields: Record<'id', string>[];
	approversCount: number;
}
