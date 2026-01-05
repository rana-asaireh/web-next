import {IKbListCardItem, ITranslations, IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {IFormattedElasticResponse} from '@core-adapter/_lib/models/elastic-search.interface';

/**
 * Country interface for agency location
 */
export interface IAgencyCountry {
	_id: string;
	job_post?: string;
	job_seeker?: string;
	translations?: ITranslations;
}

/**
 * City interface for agency location
 */
export interface IAgencyCity {
	_id: string;
	job_post?: string;
	job_seeker?: string;
	translations?: ITranslations;
}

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
	country: IAgencyCountry;
	city: IAgencyCity;
	type: string;
	deleted: boolean;
	profiles_uploaded?: number;
	job_applications_uploaded?: number;
	jobs_assigned?: number;
	login_count?: number;
	confirmed?: boolean;
	created_at: string;
	updated_at: string;
	last_activity_date?: string;
	last_login_date?: string;
	full_name: string;
	creation_source?: string;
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
export interface IAgencyList extends IFormattedElasticResponse<IAgencySource> {
	docs: IAgency[];
}

/**
 * Agency modal state
 */
export interface IAgencyModalState {
	isOpen: boolean;
	agency?: IAgency;
}

/**
 * Props for AgencyListItem component
 */
export interface IAgencyListItemProps {
	agency: IAgency;
	queryString: string;
}

/**
 * Props for AgencyListHeader component
 */
export interface IAgencyListHeaderProps {
	queryString: string;
}

/**
 * Props for AgencyModal component
 */
export interface IAgencyModalProps {
	modalState: IAgencyModalState;
	onClose: () => void;
	queryString: string;
}

/**
 * Return type for useAgencyList hook
 */
export interface IUseAgencyListReturn {
	agencyList: IAgencyList | undefined;
	isLoading: boolean;
	countryOptions: IKbOption[];
	cityOptions: IKbOption[];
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
	handleSubmit: () => void;
	isEditMode: boolean;
}
