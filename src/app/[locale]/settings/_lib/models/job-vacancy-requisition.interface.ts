import {IKbModalSchema} from '@bloovo/web-core/ui';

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
