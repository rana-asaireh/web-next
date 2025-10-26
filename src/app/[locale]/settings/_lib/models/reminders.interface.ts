import {
	IElasticResponse,
	IKbListCardItem,
	InputSchema
} from '@bloovo/web-core/ui';
import {SubmitHandler, UseFormReturn} from 'react-hook-form';

export interface IReminderReturns extends IElasticResponse {
	docs: IReminder[];
}
export interface IReminder extends IKbListCardItem {
	enabled: boolean;
	limit: string;
	frequency: IFrequencyStartData;
	start_from: IFrequencyStartData;
	action: IActionData;
	title: string;
	_id: string;
	created_at: string;
	deleted: boolean;
}

export interface IActionData {
	_id: string;
	action: string;
	when: string;
	translations: {
		AR: {
			action: string;
			description: string;
		};
		EN: {
			action: string;
			description: string;
		};
	};
}
interface IFrequencyStartData {
	value: string | number;
	unit: string | number;
}

export interface IReminderData {
	remindersData: IReminderReturns | undefined;
	isLoading: boolean;
	isSubmitting: boolean;
	error: Error | null;
	openSelectedRemider: ({
		reminderItem
	}: {
		reminderItem: IReminder;
	}) => Promise<void>;
	deleteReminder: ({id}: {id: string}) => Promise<void>;
	remindersRequiredPermissions: {
		add: string[];
		deleteRestore: string[];
		edit: string[];
	};
	isModalOpened: boolean;
	closeModal: () => void;
	openModal: () => void;
	onSubmit: SubmitHandler<IReminder>;
	initialValues?: IReminder;
}

export interface IReminderFormModalProps {
	opened: boolean;
	onClose: () => void;
	onSubmit: SubmitHandler<IReminder>;
	initialValues?: IReminder;
	isSubmitting: boolean;
}
export interface IReminderFormModal {
	initialValues?: IReminder;
	opened: boolean;
}
export interface IReminderFormModalReturns {
	title: string;
	submitLabel: string;
	selectedActionDescription?: IActionData;
	methods: UseFormReturn<IReminder>;
	limitSchema: InputSchema[];
	repeatSchema: InputSchema[];
	actionSchema: InputSchema[];
	startFromSchema: InputSchema[];
}
