import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {IElasticResponse, IKbListCardItem, InputSchema, ITranslations, IKbTab} from '@bloovo/web-core/ui';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {TranslationValues} from 'next-intl';
import {FieldArrayWithId, UseFormReturn} from 'react-hook-form';
import {Dispatch, SetStateAction} from 'react';
import {OrgStructureActionType} from './org-structure.type';

export interface IOrganizationItemProps {
	organization?: IOrgStructure;
	activeStep?: string;
	allowClick?: boolean;
	withDeleteButton?: boolean;
	clickableUntil?: number;
	onLevelChange?: (levelId: string) => void;
}

export interface IProcessedSchema {
	schema: InputSchema;
	multiLevelSchema?: InputSchema;
	isApproverField: boolean;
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
}

export interface IOrgUnit {
	_id: string;
	name: string;
	parent_id: string | null;
	level_id: string;
	parent?: IOrgUnit | string;
	level?: IOrgLevel | string;
	translations: ITranslations;
	hiring_managers: IAdminUserData[];
	business_partners: IAdminUserData[];
	hiringManagers?: IAdminUserData[];
	approvers: {
		approvers: {admins: IAdminUserData[]}[];
		multi_level?: boolean;
	};
	offer_requisition_approvers: {
		approvers: {admins: IAdminUserData[]}[];
		multi_level?: boolean;
	};
	job_vacancy_approvers: {
		approvers: {admins: IAdminUserData[]}[];
		multi_level?: boolean;
	};
	number_of_children?: number;
	children?: IOrgUnit[];
	can_assign_recruiter?: boolean;
}

export interface IOrgUnitPayload {
	name: string;
	level: string;
	parent: string | null;
	hiring_managers: string[];
	hiringManagers: string[];
	business_partners: string[];
	approvers: {
		approvers: {order: number; admins: string[]}[];
		multi_level: boolean;
		approversLevelsCounter: number | string;
	};
	job_vacancy_approvers: {
		approvers: {order: number; admins: string[]}[];
		multi_level: boolean;
		approversLevelsCounter: number | string;
	};
	offer_requisition_approvers: {
		approvers: {order: number; admins: string[]}[];
		multi_level: boolean;
		approversLevelsCounter: number | string;
	};
	can_assign_recruiter: boolean;
	translations: ITranslations;
}

export interface IOrgUnitResponse extends IElasticResponse {
	docs: IOrgUnit[];
	units?: IOrgUnit[];
}

export interface IOrgLogo {
	logo: string;
	translations?: {
		[key: string]: string | undefined;
	};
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

export interface IOrgStructureBulkImportPayload {
	org_name: IOrgImportUnit;
	rows: (string[] | IOrgImportUnit[])[];
}

export interface IUseOrgStructureImport {
	isSubmitting: boolean;
	methods: UseFormReturn<IOrgStructureBulkImportFormData>;
	error: Errors | null;
	resetErrors: () => void;
	onSubmit: (values: IOrgStructureBulkImportFormData) => Promise<void>;
}

export interface IOrgStructureFormData {
	name: string;
	name_ar: string;
	orgLevelsCounter: number;
	levels: {name_en: string; name_ar: string}[];
	logos?: {[key: string]: string | undefined};
	logo?: string;
	logo_ar?: string;
}

export interface IOrgStructurePayload {
	name: string;
	orgLevelsCounter: number;
	levels: {id?: string; name: string; order: number}[];
	logo: {logo: string; translations: {[key: string]: string; AR: string}};
	main: boolean;
	translations: ITranslations;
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
	error: Error | null;
	languages: IKbTab[];
	nameEnSchema: InputSchema;
	nameArSchema: InputSchema;
	logoSchema: InputSchema;
	logoArSchema: InputSchema;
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
	handleOrgStructureAction: ({actionType}: {actionType: OrgStructureActionType}) => Promise<void>;
	getModalTranslations: (key: string, values?: TranslationValues) => string;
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
	approvers_levels: IApproverStage[];
	approvers_counter: number;
	job_vacancy_approvers: string[];
	job_vacancy_approvers_multi_level: boolean;
	job_vacancy_approvers_levels: IApproverStage[];
	job_vacancy_approvers_counter: number;
	offer_requisition_approvers: string[];
	offer_requisition_approvers_multi_level: boolean;
	offer_requisition_approvers_levels: IApproverStage[];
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
	onSubmit: (values: IOrgUnitPayload) => void;
	onCancel: () => void;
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
	onSubmit: (values: IOrgUnitPayload) => void;
}
export interface IOrgUnitExtraApproversFormData {
	approverLevelsCounter: number;
	currentFinalApprovers: IApproverStage[];
}

export interface IOrgUnitExtraApproversModalProps {
	opened: boolean;
	orgId: string;
	initialApprovers: IApproverStage[];
	onClose: () => void;
}
export interface IBuildApproverPayloadParams {
	isMultiLevel: boolean;
	levels: IApproverStage[];
	singleLevelApprovers: string[];
	counter: number;
}
export interface IApproverStage {
	admins: (string | {_id: string})[];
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
	hasChildren: boolean;
	shouldRenderChildren: boolean;
	handleToggleExpand: () => Promise<void>;
}

export interface IApproverFieldConfig {
	name: string;
	counterName: string;
	useOrgIdInApi: boolean;
}

export interface IOrgUnitApproverFieldProps {
	schema: IProcessedSchema['schema'];
	multiLevelSchema: IProcessedSchema['multiLevelSchema'];
	approverConfig: IApproverFieldConfig | null;
	form: UseFormReturn<IOrgUnitFormData>;
	orgId: string;
	t: ITranslateFunction;
}

export interface IUseOrgUnitFormReturn {
	form: UseFormReturn<IOrgUnitFormData>;
	orgId: string;
	processedSchemas: IProcessedSchema[];
	getApproverFieldConfig: ({fieldName}: {fieldName: string}) => IApproverFieldConfig | null;
	handleSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
	t: ITranslateFunction;
}

export interface IUseOrgUnitExtraApproversProps {
	orgId: string;
	initialApprovers: IApproverStage[];
	onClose: () => void;
}

export interface IUseOrgUnitExtraApproversReturn {
	methods: UseFormReturn<IOrgUnitExtraApproversFormData>;
	watchedApprovers: IApproverStage[] | undefined;
	t: ITranslateFunction;
	orgId: string;
	handleSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
}

export interface IUseOrgStructureUpdatePageReturn {
	t: ITranslateFunction;
	orgId: string;
	organization: IOrgStructure | undefined;
	units: IOrgUnit[];
	isOrgLoading: boolean;
	isUnitsLoading: boolean;
	isActionLoading: boolean;
	modalOpened: boolean;
	extraApproversModalOpened: boolean;
	selectedUnit: IOrgUnit | null;
	selectedParentId: string | null;
	activeLevelId: string;
	parentUnitsOptions: {value: string; label: string}[];
	levels: IOrgLevel[];
	actionError: Errors | null;
	handleLevelChange: (levelId: string) => void;
	handleAdd: (parentId: string | null) => void;
	handleEdit: (unit: IOrgUnit) => void;
	handleSubmit: (payload: IOrgUnitPayload) => Promise<void>;
	handleCloseModal: () => void;
	handleOpenExtraApprovers: () => void;
	handleCloseExtraApprovers: () => void;
	handleEditOrg: () => void;
	onDeleteUnit: (unitId: string) => Promise<void>;
}
