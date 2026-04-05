import {IBaseLookup} from '@settings/_lib/models/lookups.interface';
import {IKbListCardItem, InputSchema, IElasticResponse} from '@bloovo/web-core/ui';
import {FieldValues, UseFormReturn} from 'react-hook-form';

/**
 * Agency source interface - represents the raw _source data from Elasticsearch
 * This does NOT include _id as it comes from the hit level
 */
export interface IAgencySource {
	name: string;
	first_name: string;
	last_name: string;
	email: string;
	phone_number: string;
	country: IBaseLookup;
	city: IBaseLookup;
	type: string;
	deleted: boolean;
	profiles_uploaded?: number;
	job_applications_uploaded?: number;
	jobs_assigned?: number;
	confirmed?: boolean;
	created_at: string;
	updated_at: string;
	full_name: string;
}

/**
 * Main Agency interface - includes _id from formatter
 */
export interface IAgency extends IKbListCardItem, IAgencySource {
	_id: string;
}

/**
 * Paginated response for agency list
 * Uses IFormattedElasticResponse for proper typing with the formatter utility
 */
export interface IAgencyList extends IElasticResponse {
	docs: IAgency[];
}

/**
 * Props for AgencyListItem component
 */
export interface IAgencyListItemProps {
	agency: IAgency;
	queryString?: string;
}

/**
 * Props for AgencyListHeader component
 */
export interface IAgencyListHeaderProps {
	queryString: string;
}

/**
 * Return type for useAgencyList hook
 */
export interface IUseAgencyListReturn {
	agencyList: IAgencyList | undefined;
	isLoading: boolean;
}

/**
 * Return type for useAgencyListActions hook
 */
export interface IUseAgencyListActionsReturn {
	isSubmitting: boolean;
	onSubmit: ({formValue, actionType}: {formValue: FieldValues; actionType: AgencyActionType}) => Promise<void>;
}

/**
 * Agency form data for create/update
 */
export interface IAgencyFormData {
	name: string;
	first_name: string;
	last_name: string;
	email: string;
	phone_number: string;
	country: string;
	city: string;
}

/**
 * Action types for agency CRUD operations
 */
export type AgencyActionType = 'create' | 'update' | 'delete' | 'restore';

/**
 * Props for AgencyFormModal component
 */
export interface IAgencyFormModalProps {
	opened: boolean;
	onClose: () => void;
	agency?: IAgency;
	queryString: string;
}

/**
 * Props for useAgencyFormModal hook
 */
export interface IUseAgencyFormModalProps {
	agency?: IAgency;
	queryString: string;
	onClose: () => void;
}

/**
 * Return type for useAgencyFormModal hook
 */
export interface IUseAgencyFormModalReturn {
	form: UseFormReturn<IAgencyFormData>;
	inputSchema: InputSchema[];
	isSubmitting: boolean;
	isEditMode: boolean;
	handleSubmit: () => void;
	handleClose: () => void;
}

export interface IAgencyDetailsProps {
	agencyId: string;
}
export interface IAgencyDetailsStatistics {
	profiles_uploaded: number;
	job_applications_uploaded: number;
	jobs_assigned: number;
	jobs_active: number;
}
export interface IAgencyDetailsReturn {
	agency?: IAgency;
	opened: boolean;
	close: () => void;
	open: () => void;
	onSubmit: ({formValue, actionType}: {formValue: FieldValues; actionType: AgencyActionType}) => Promise<void>;
	name?: string;
	deleted?: boolean;
	email?: string;
	phone_number?: string;
	jobs_assigned?: number;
	jobs_active?: number;
	profiles_uploaded?: number;
	countryName: string;
	cityName: string;
}
