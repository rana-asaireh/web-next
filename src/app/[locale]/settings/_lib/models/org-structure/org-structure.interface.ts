import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {TranslationValues} from 'next-intl';

export interface IOrganizationItemProps {
	organization?: IOrgStructure;
	activeStep?: string;
	allowClick?: boolean;
	clickableUntil?: number;
	onStepChange?: (stepIndex: number) => void;
}

export interface IOrgStructureResponse extends IElasticResponse {
	docs: IOrgStructure[];
}

export interface IOrgStructure extends IKbListCardItem {
	_id: string;
	deleted: boolean;
	levels: IOrgLevel[];
	logo: IOrgLogo;
}

export interface IOrgLevel {
	name: string;
}

export interface IOrgLogo {
	logo: string;
}

export interface IOrgStructureItemActionsProps {
	org: IOrgStructure;
	deleted: boolean;
}

export interface IOrgStructureActionsHookReturn {
	requiredPermissions: {
		add: string[];
		edit: string[];
		deleteRestore: string[];
	};
	handleOrgStructureAction: ({actionType}: {actionType: string}) => Promise<void>;
	getModalTranslations: (key: string, values?: TranslationValues) => string;
}

export interface IUseOrgStructureActions {
	onClickEdit: (org: IOrgStructure) => void;
	onClickAddButton: () => void;
}
