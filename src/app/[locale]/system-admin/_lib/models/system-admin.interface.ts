import type {InputSchema} from '@bloovo/web-core/ui';
import {SetStateAction, Dispatch} from 'react';
import type {SubmitHandler, UseFormReturn} from 'react-hook-form';

export interface IUserEmailDoc {
	_id: string;
	email: string;
}

export interface IUsersEmailsResponse {
	docs: IUserEmailDoc[];
}

export interface IModuleIdDoc {
	_id: string;
	name: string;
}

export interface IModuleIdsResponse {
	docs: IModuleIdDoc[];
}

export interface ITechnicalSupportChangeEmailFormValues {
	email: string;
	new_email: string;
}

export interface ITechnicalSupportDeleteRecordsFormValues {
	model: string;
	ids: string[];
}

export interface ITechnicalSupportDeletePasswordFormValues {
	password: string;
}

export interface ITechnicalSupportChangeEmailFormHookReturn {
	methods: UseFormReturn<ITechnicalSupportChangeEmailFormValues>;
	changeEmailSchema: InputSchema[];
	isConfirmModalOpened: boolean;
	closeConfirmModal: () => void;
	onRequestChangeEmail: SubmitHandler<ITechnicalSupportChangeEmailFormValues>;
	onConfirmChangeEmailClick: ReturnType<UseFormReturn<ITechnicalSupportChangeEmailFormValues>['handleSubmit']>;
}

export interface ITechnicalSupportDeletePasswordModalHookProps {
	getDeleteContext: () => {selectedModel: string; ids: string[]};
	onAfterDelete?: () => void;
	onRequestClose: () => void;
	modelObjectInputCacheId: Dispatch<SetStateAction<number>>;
}

export interface ITechnicalSupportDeletePasswordModalProps extends ITechnicalSupportDeletePasswordModalHookProps {
	isPasswordModalOpened: boolean;
}

export interface ITechnicalSupportDeletePasswordModalHookReturn {
	passwordMethods: UseFormReturn<ITechnicalSupportDeletePasswordFormValues>;
	passwordSchema: InputSchema[];
	confirmDeleteWithPassword: SubmitHandler<ITechnicalSupportDeletePasswordFormValues>;
	closePasswordModal: () => void;
}

export interface ITechnicalSupportDeleteRecordsFormHookReturn {
	methods: UseFormReturn<ITechnicalSupportDeleteRecordsFormValues>;
	deleteRecordsSchema: InputSchema[];
	getDeleteContext: () => {selectedModel: string; ids: string[]};
	onAfterDelete: () => void;
	selectedModel: string;
	idsApiPath?: string;
	modelObjectInputCacheId: number;
	setModelObjectInputCacheId: Dispatch<SetStateAction<number>>;
}
