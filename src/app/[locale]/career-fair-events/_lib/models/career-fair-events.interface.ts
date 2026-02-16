import {IElasticResponse, IKbListCardItem, ITranslatedEntity, InputSchema} from '@bloovo/web-core/ui';
import {IRegistrationForm} from '@users/_lib/models/user-data.interface';
import {Errors} from '@bloovo/web-core/models';
import {UseFormReturn} from 'react-hook-form';
import {ActionType, FormActionHandlers} from '@core-adapter/_lib/model/form.type';

export interface ICareerFairEvent extends IKbListCardItem {
	job_title: string;
	image: string;
	country: ITranslatedEntity;
	city: ITranslatedEntity;
	address: string;
	gender: ITranslatedEntity;
	start_date: string;
	end_date: string;
	active: boolean;
	link?: string;
	deleted?: boolean;
	registration_form?: IRegistrationForm;
	image_link?: string;
}

export interface ICareerFairEventsResponse extends IElasticResponse {
	docs: ICareerFairEvent[];
}

export interface IUseCareerFairEventsCard {
	requiredPermissions: {add: string[]; edit: string[]; deleteRestore: string[]};
	imageSrc: string | undefined;
	careerFairEventCardSchema: {title: string; value: string}[];
}

export interface IUseCareerFairEventsListFetch {
	careerFairEventsList: ICareerFairEventsResponse | undefined;
	isLoading: boolean;
	error?: Errors | null;
}

export interface IUseCareerFairEventsActions {
	careerFairEventsActions: ({id}: {id?: string}) => FormActionHandlers;
	onClickCreateButton: () => void;
	onClickEditButton: (args: {item: IKbListCardItem}) => void;
	onClickViewDetailsButton: ({id}: {id: string}) => void;
	onClickDeleteButton: (args: {actionType: ActionType; item: IKbListCardItem}) => Promise<void>;
	successMessageMap: Record<ActionType, (name: string) => string>;
	isLoading: boolean;
}

export interface IUseCareerFairEventsFormReturn {
	handleSubmit: (args: {formValues: ICareerFairEvent; actionType: ActionType}) => Promise<void>;
	methods: UseFormReturn<ICareerFairEvent>;
	careerFairEventFormFirstColSchema: InputSchema[];
	careerFairEventFormSecondColSchema: InputSchema[];
}
export interface IUseCareerFairEventQr {
	qrSource: string;
	handleDownload: () => void;
}

export interface IUseCareerFairEventShareModal {
	opened: boolean;
	shareUrl: string;
	openShareModal: (event: ICareerFairEvent) => void;
	closeShareModal: () => void;
}

export interface ICareerFairEventsCard {
	careerFairEvent: ICareerFairEvent;
	handleShareLinkClick: (event: ICareerFairEvent) => void;
	handleQrCodeClick: (event: ICareerFairEvent) => void;
	canViewDetails?: boolean;
	showDeleteButton?: boolean;
}

export type ICareerFairEventsCardExtraActions = ICareerFairEventsCard;

export interface IUseCareerFairEventQrModal {
	opened: boolean;
	qrUrl: string;
	openQrModal: (event: ICareerFairEvent) => void;
	closeQrModal: () => void;
}

export interface ICareerFairInfoItem {
	title: string;
	value: string;
	withTruncated?: boolean;
}
export interface IUseCareerFairEventDetails {
	handleDownloadCareerFairReport: () => void;
	isDownloadCareerFairReportLoading: boolean;
}

export interface IUseCareerFairEventCandidateItem {
	fullName: string;
	imageSrc: string | undefined;
	careerFaiAppliedCandidateSchema: ICareerFairInfoItem[];
	viewCandidateProfile: () => void;
}
