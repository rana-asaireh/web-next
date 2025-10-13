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
	updateReminder: ({reminderId}: {reminderId: string}) => Promise<void>;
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
	getRemindersActionsList: ({actionId}: {actionId: string}) => void;
	selectedAction?: IActionData;
}

export interface IReminderFormModalProps {
	opened: boolean;
	onClose: () => void;
	onSubmit: SubmitHandler<IReminder>;
	initialValues?: IReminder;
	isSubmitting: boolean;
	getRemindersActionsList: ({actionId}: {actionId: string}) => void;
	selectedAction?: IActionData;
}
export interface IReminderFormModal {
	initialValues?: IReminder;
	getRemindersActionsList: ({actionId}: {actionId: string}) => void;
	selectedAction?: IActionData;
	opened: boolean;
}
export interface IReminderFormModalReturns {
	title: string;
	submitLabel: string;
	selectedActionDescription?: string;
	methods: UseFormReturn<IReminder>;
	limitSchema: InputSchema[];
	repeatSchema: InputSchema[];
	actionSchema: InputSchema[];
	startFromSchema: InputSchema[];
}
