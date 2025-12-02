import {IKbModalSchema} from '@bloovo/web-core/ui';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {JobVacancyRequisitionStructureType} from './job-vacancy-requisition.type';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {OfferRequisitionApprovers} from './offer-requisition.type';
import {FieldValues, UseFormReturn} from 'react-hook-form';

export interface IOfferRequisition {
	in_range_org_structure: boolean;
	above_range_org_structure: boolean;
	approvers_first: boolean;
	above_range_final_approvers: {
		approvers: IAdminUserData[];
	}[];
	in_range_final_approvers: {
		approvers: IAdminUserData[];
	}[];
	auto_approve?: boolean;
	number_of_days?: number;
}

export interface IUseOfferRequisition {
	isApproverFirst: boolean;
	isInRangeOrgStructure: boolean;
	isAboveRangeOrgStructure: boolean;
	offerRequisitionData?: IOfferRequisition;
	isLoading: boolean;
	onApprovalFlowItemClick: ({approversFirst}: {approversFirst: boolean}) => Promise<void>;
}

export interface IUseOfferRequisitionClickReturn {
	opened: boolean;
	offerRequisitionModalSchema: IKbModalSchema;
	loading: boolean;
	open: () => void;
	close: () => void;
	handleCardClick: ({type}: {type: JobVacancyRequisitionStructureType}) => void;
	handleConfirm: () => void;
	handleCancel: () => void;
}
export interface IUseOfferRequisitionClick {
	t: ITranslateFunction;
	isInRangeOrgStructure: boolean;
	isAboveRangeOrgStructure: boolean;
	isApproverFirst: boolean;
	rangeType: OfferRequisitionApprovers;
	methods: UseFormReturn<FieldValues>;
}
