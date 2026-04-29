import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {IElasticResponse, IKbListCardItem, InputSchema, IKbTab, IKbOption, ITranslations} from '@bloovo/web-core/ui';
import {IWebsiteSettings} from '../website-settings.interface';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {TranslationValues} from 'next-intl';
import {Control, FieldArrayWithId, UseFormReturn, UseFormSetValue} from 'react-hook-form';
import {Dispatch, SetStateAction} from 'react';
import {ActionType} from '@core-adapter/_lib/model/form.type';

export interface IOrganizationItemProps {
	organization?: IOrgStructure;
	activeStep?: string;
	allowClick?: boolean;
	withDeleteButton?: boolean;
	clickableUntil?: number;
	onLevelChange?: (levelId: string) => void;
}

export interface IOrgStructureResponse extends IElasticResponse {
	docs: IOrgStructure[];
}

export interface IOrgStructure extends IKbListCardItem {
	_id: string;
	deleted: boolean;
	levels: IOrgLevel[];
	logo: IOrgLogo;
	final_approvers?: IApproverStage[];
}

export interface IOrgLevel {
	_id: string;
	name: string;
	translations?: Record<string, {name: string}>;
}

export interface IApproverPayload {
	approvers: {order: number; admins: string[]}[];
	multi_level: boolean;
	approversLevelsCounter: number | string;
}

export interface IOrgUnitApprover {
	approvers: IApproverStage[];
	multi_level?: boolean;
}

export interface IOrgUnit extends IKbListCardItem {
	_id: string;
	name: string;
	parent: string | null;
	level: string;
	hiring_managers: IAdminUserData[];
	business_partners: IAdminUserData[];
	approvers: IOrgUnitApprover;
	offer_requisition_approvers: IOrgUnitApprover;
	job_vacancy_approvers: IOrgUnitApprover;
	number_of_children?: number;
	can_assign_recruiter?: boolean;
}

export interface IOrgUnitPayload {
	name: string;
	level: string;
	parent: string | null;
	hiring_managers: string[];
	hiringManagers: string[];
	business_partners: string[];
	approvers: IApproverPayload;
	job_vacancy_approvers: IApproverPayload;
	offer_requisition_approvers: IApproverPayload;
	can_assign_recruiter: boolean;
	translations: ITranslations;
}

export interface IOrgUnitResponse extends IElasticResponse {
	docs: IOrgUnit[];
	units?: IOrgUnit[];
}

export interface IOrgLogo {
	logo: string;
	translations?: Record<string, string>;
}

export interface IOrgStructureItemActionsProps {
	org: IOrgStructure;
	deleted: boolean;
	withDeleteButton?: boolean;
}

export interface IUseOrgStructureActions {
	isDownloadingOrganizationSettingsTemplate: boolean;
	onClickEdit: (org: IOrgStructure) => void;
	onClickAddButton: () => void;
	onClickDownloadTemplateButton: () => void;
}

export interface IOrgStructureBulkImportFormData {
	org_name: {
		name: string;
		name_ar: string;
	};
	file: string;
}

export interface IOrgImportUnit {
	name: string;
	translation: {
		EN: string;
		AR: string;
	};
}

export interface IUseOrgStructureImport {
	isSubmitting: boolean;
	methods: UseFormReturn<IOrgStructureBulkImportFormData>;
	error: Errors | null;
	resetErrors: () => void;
	onSubmit: (values: IOrgStructureBulkImportFormData) => Promise<void>;
}

export interface IOrgStructureFormData {
	translations: Record<string, {name: string}>;
	logoTranslations: Record<string, string>;
	orgLevelsCounter: number;
	levels: {name: string; id?: string}[];
}

export interface IOrgStructurePayload {
	name: string;
	orgLevelsCounter: number;
	levels: {name: string; order: number; id?: string}[];
	logo: {logo: string; translations: Record<string, string>};
	main: boolean;
	translations: Record<string, {name: string}>;
}

export interface IUseOrgStructureActionsReturn {
	t: ITranslateFunction;
	methods: UseFormReturn<IOrgStructureFormData>;
	levelsCount: number;
	activeTab: string;
	levels: IOrgStructureFormData['levels'];
	fields: FieldArrayWithId<IOrgStructureFormData, 'levels', 'id'>[];
	activeStep: string | number;
	isLoading: boolean;
	isUploading: boolean;
	error: Error | null;
	languages: IKbTab[];
	nameSchema: InputSchema;
	logoSchema: InputSchema;
	defaultLangAbbr: string | undefined;
	orgId?: string;
	setActiveTab: Dispatch<SetStateAction<string>>;
	setActiveStep: Dispatch<SetStateAction<string | number>>;
	handleIncrement: () => void;
	handleDecrement: () => void;
	onSubmit: (data: IOrgStructureFormData) => Promise<void>;
	requiredPermissions: {
		add: string[];
		edit: string[];
		deleteRestore: string[];
	};
	handleOrgStructureAction: ({actionType}: {actionType: ActionType}) => Promise<void>;
	getModalTranslations: (key: string, values?: TranslationValues) => string;
	onFileUploadStart: ({key}: {key: string}) => void;
	onFileUploadEnd: ({key}: {key: string}) => void;
}
export interface IOrgUnitFormData {
	name: string;
	name_ar: string;
	level_id: string;
	parent_id: string | null;
	hiring_managers: string[];
	business_partners: string[];
	approvers: string[];
	approvers_multi_level: boolean;
	approvers_levels: {order: number; admins: string[]}[];
	approvers_counter: number;
	job_vacancy_approvers: string[];
	job_vacancy_approvers_multi_level: boolean;
	job_vacancy_approvers_levels: {order: number; admins: string[]}[];
	job_vacancy_approvers_counter: number;
	offer_requisition_approvers: string[];
	offer_requisition_approvers_multi_level: boolean;
	offer_requisition_approvers_levels: {order: number; admins: string[]}[];
	offer_requisition_approvers_counter: number;
	can_assign_recruiter: boolean;
}

export interface IOrgUnitFormProps {
	initialValues?: Partial<IOrgUnit>;
	orgId: string;
	levels: IOrgLevel[];
	isLoading?: boolean;
	error?: Error | null;
	opened: boolean;
	onSubmit: (values: IOrgUnitPayload) => Promise<boolean>;
	onCancel: () => void;
	websiteSettings?: IWebsiteSettings;
}

export interface IOrgStructureUnitsTreeProps {
	units: IOrgUnit[];
	orgId: string;
	filteredUnits?: IOrgUnit[];
	onAdd: (parentId: string | null) => void;
	onEdit: (unit: IOrgUnit) => void;
	onDelete: (unitId: string) => void;
}

export interface IOrgUnitDetailDisplayProps {
	labelKey: string;
	details?: unknown;
	isApproversDisplay?: boolean;
}

export interface IOrgUnitNodeProps {
	orgUnit: IOrgUnit;
	allOrgUnits: IOrgUnit[];
	orgId: string;
	isLastChild?: boolean;
	isRootNode?: boolean;
	onAddChildUnit: (parentId: string | null) => void;
	onEditUnit: (unit: IOrgUnit) => void;
	onDeleteUnit: (unitId: string) => void;
}

export interface IOrgUnitNodeActionsProps {
	orgUnit: IOrgUnit;
	onEdit: (unit: IOrgUnit) => void;
	onDelete?: (unitId: string) => void;
}

export interface IUseOrgUnitFormProps {
	initialValues?: Partial<IOrgUnit>;
	orgId: string;
	levels: IOrgLevel[];
	onSubmit: (values: IOrgUnitPayload) => Promise<boolean>;
	opened: boolean;
}
export interface IOrgUnitExtraApproversFormData {
	approverLevelsCounter: number;
	currentFinalApprovers: {admins: string[]; order?: number}[];
}

export interface IOrgUnitExtraApproversModalProps {
	opened: boolean;
	orgId: string;
	initialApprovers: IApproverStage[];
	onClose: () => void;
}
export interface IBuildApproverPayloadParams {
	isMultiLevel: boolean;
	levels: {order: number; admins: string[]}[];
	singleLevelApprovers: string[];
	counter: number;
}
export interface IApproverStage {
	admins: IAdminUserData[];
	order?: number;
}
export interface IApproverData {
	approvers?: IApproverStage[];
	multi_level?: boolean;
}

export interface IUseOrgUnitNodeReturn {
	isExpanded: boolean;
	isLoadingChildren: boolean;
	childUnits: IOrgUnit[];
	hasChildrenUnits: boolean;
	shouldRenderChildren: boolean;
	handleToggleExpand: () => Promise<void>;
}

export interface IOrgUnitFormSchemas {
	mainSchema: InputSchema[];
	approverSchemas: InputSchema[];
	recruiterSchema: InputSchema[];
}

export interface IUseOrgUnitFormReturn {
	form: UseFormReturn<IOrgUnitFormData>;
	orgId: string;
	schemas: IOrgUnitFormSchemas;
	websiteSettings: IWebsiteSettings | undefined;
	handleSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
	t: ITranslateFunction;
}

export interface IUseOrgUnitActionsReturn {
	isLoading: boolean;
	error: Errors | null;
	onAddUnit: (unitData: IOrgUnitPayload) => Promise<boolean>;
	onUpdateUnit: (unitId: string, unitData: IOrgUnitPayload) => Promise<boolean>;
	onDeleteUnit: (unitId: string) => Promise<boolean>;
	getModalTranslations: (unitName: string) => ITranslateFunction;
}

export interface IUseOrgUnitExtraApproversProps {
	orgId: string;
	initialApprovers: IApproverStage[];
	onClose: () => void;
	opened?: boolean;
}

export interface IUseOrgUnitExtraApproversReturn {
	methods: UseFormReturn<IOrgUnitExtraApproversFormData>;
	watchedApprovers: {admins: string[]; order?: number}[] | undefined;
	orgId: string;
	t: ITranslateFunction;
	handleSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
}

export interface IUseOrgStructureUpdatePageReturn {
	t: ITranslateFunction;
	orgId: string;
	organization: IOrgStructure | undefined;
	units: IOrgUnit[];
	unitsPages: number;
	unitsPage: number;
	unitsTotalDocs: number;
	queryString: string;
	isOrgLoading: boolean;
	isUnitsLoading: boolean;
	isActionLoading: boolean;
	modalOpened: boolean;
	extraApproversModalOpened: boolean;
	selectedUnit: IOrgUnit | null;
	selectedParentId: string | null;
	activeLevelId: string;
	parentUnitsOptions: IKbOption[];
	levels: IOrgLevel[];
	actionError: Errors | null;
	handleLevelChange: (levelId: string) => void;
	handleAdd: (parentId: string | null) => void;
	handleEdit: (unit: IOrgUnit) => void;
	handleSubmit: (payload: IOrgUnitPayload) => Promise<boolean>;
	handleCloseModal: () => void;
	handleOpenExtraApprovers: () => void;
	handleCloseExtraApprovers: () => void;
	handleEditOrg: () => void;
	onDeleteUnit: (unitId: string) => Promise<boolean>;
}

export interface IUseOrgUnitApproverProps {
	name: string;
	levelsName: string;
	counterName: string;
	label: string;
}

export interface IUseOrgUnitApproverReturn {
	t: ITranslateFunction;
	control: Control<IOrgUnitFormData>;
	isMultiLevel: boolean;
	config: {
		name: string;
		counterName: string;
		label: string;
	};
	apiUrl: string;
	multiLevelFieldName: string;
	setValue: UseFormSetValue<IOrgUnitFormData>;
}
