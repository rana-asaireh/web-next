import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';

export interface IStageTemplate extends IKbListCardItem {
	deleted: boolean;
	deletable: boolean;
	created_on?: string | Date;
	translations: {
		EN?: {name: string};
		AR?: {name: string};
		[key: string]: {name: string} | undefined;
	};
}

export interface IStagesTemplateList extends IElasticResponse {
	docs: IStageTemplate[];
}

export interface IStageCardTemplateProps {
	stage: IStageTemplate;
	onEditClick: (stage: IStageTemplate) => void;
	onDeleteClick: (stage: IStageTemplate, actionType: 'delete' | 'restore') => Promise<void>;
}

export interface IStageTemplateModalProps {
	state: {
		isOpen: boolean;
		template?: IStageTemplate;
	};
	onClose: () => void;
}

export interface IStageTemplateFormValues {
	translations: {
		AR: {
			name: string;
		};
		EN: {
			name: string;
		};
	};
}
