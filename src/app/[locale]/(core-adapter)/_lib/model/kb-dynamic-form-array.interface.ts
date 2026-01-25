import {ReactNode} from 'react';
import {ArrayPath, Control, FieldArrayWithId, FieldValues, Path, UseFormSetValue} from 'react-hook-form';

export interface IDynamicFormArrayProps<
	T extends FieldValues = FieldValues,
	TPath extends ArrayPath<T> = ArrayPath<T>
> {
	name: TPath;
	counterName: Path<T>;
	control: Control<T>;
	setValue: UseFormSetValue<T>;
	appendValue?: Partial<T[TPath] extends Array<infer U> ? U : never>;
}

export interface IDynamicFormArrayReturn<
	T extends FieldValues = FieldValues,
	TPath extends ArrayPath<T> = ArrayPath<T>
> {
	fields: FieldArrayWithId<T, TPath>[];
	counterValue: number;
	handleIncrement: () => void;
	handleDecrement: () => void;
}

export interface IKbDynamicFormArrayProps<TField extends {id: string} = {id: string}> {
	label: string;
	counterValue: number;
	fields: TField[];
	required?: boolean;
	onIncrement: () => void;
	onDecrement: () => void;
	renderItem: (field: TField, index: number) => ReactNode;
}
