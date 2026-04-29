import {IElasticResponse, InputSchema} from '@bloovo/web-core/ui';
import {ILanguage} from '@settings/_lib/models/language';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {UseFormReturn} from 'react-hook-form';

export interface ISystemLanguage extends ILanguage {
	right_to_left: boolean;
	deleted: boolean;
}

export interface ISystemLanguageCardItem extends ISystemLanguage {
	canEdit: boolean;
	canDeleted: boolean;
	canRestore: boolean;
}

export interface ISystemLanguagesResponse extends IElasticResponse {
	docs: ISystemLanguage[];
}

export interface ISystemLanguageFormValues {
	name: string;
	native_name: string;
	abbreviation: string;
	right_to_left: string;
	is_default: string[];
}

export interface IUseSystemLanguageActionsProps {
	language?: ISystemLanguage | null;
	onCloseAction?: () => void;
}

export interface ISystemLanguageFormSubmitArgs extends Pick<IUseSystemLanguageActionsProps, 'language'> {
	values: ISystemLanguageFormValues;
}

export interface ILanguagesFormModalProps extends Pick<IUseSystemLanguageActionsProps, 'language' | 'onCloseAction'> {
	opened: boolean;
}

export interface IUseSystemLanguageActions {
	data?: ISystemLanguagesResponse;
	isLoading: boolean;
	fetchError: unknown;
	url: string;
	saveLanguage: (args: ISystemLanguageFormSubmitArgs) => Promise<boolean>;
	deleteOrRestoreLanguage: (args: {language: ISystemLanguage; actionType: ActionType}) => Promise<boolean>;
	selectedLanguage: ISystemLanguage | null;
	isEditModalOpened: boolean;
	handleEdit: (args: {item: ISystemLanguageCardItem}) => void;
	handleDelete: (args: {actionType: ActionType; item: ISystemLanguageCardItem}) => Promise<void>;
	closeEditModal: () => void;
	isSubmitting: boolean;
	error: Error | null;
	methods: UseFormReturn<ISystemLanguageFormValues>;
	inputSchema: InputSchema[];
	isEditMode: boolean;
	handleSubmit: () => Promise<void>;
	handleClose: () => void;
}
