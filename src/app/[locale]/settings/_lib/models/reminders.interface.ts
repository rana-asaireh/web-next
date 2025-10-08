import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';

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
}

export interface IReminderForm {
	action: string;
	limit: string;
	enabled: boolean;
	frequencyValue: string;
	frequencyUnit: string;
	startFromValue: string;
	startFromUnit: string;
}
interface IActionData {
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
	value: string;
	unit: string;
}
export interface IReminderFormBody {
	_id?: string;
	action: string;
	limit: string;
	enabled: boolean;
	frequency: IFrequencyStartData;
	start_from: IFrequencyStartData;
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
	onSubmit: (values: IReminderForm) => Promise<void>;
	initialValues?: IReminder;
}

export interface IReminderFormModalProps {
	opened: boolean;
	onClose: () => void;
	onSubmit: (values: IReminderForm) => void;
	initialValues?: IReminder;
	isSubmitting: boolean;
}
