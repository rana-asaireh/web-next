import {FieldValues} from 'react-hook-form';

export type FormActionHandlerType = (payload: FieldValues) => Promise<void>;
export type ActionsType = 'create' | 'update' | 'delete' | 'restore';
export type FormActionHandlers = {
	create: FormActionHandlerType;
	update: FormActionHandlerType;
	delete: FormActionHandlerType;
	restore: FormActionHandlerType;
};

export type ActionType = 'create' | 'update' | 'delete' | 'restore';
