import {ComponentType, ReactNode} from 'react';
import {INPUT_BUILDER_TYPES} from '@settings/_lib/constants/input-builder/input-builder.constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {InputBuilderPropsType} from './input-builder.type';

export interface IInputBuilderBaseComponentProps {
	children?: ReactNode;
}

/**
 * @description Represents a component within the componentList array.
 * It can either be a component with props or an input schema.
 */
export interface IInputBuilderComponent {
	inputSchema?: InputSchema;
	props?: InputBuilderPropsType;
	component?: ComponentType<InputBuilderPropsType>;
}

/**
 * @description Represents a configuration item for a specific input builder type.
 */
export interface IInputBuilderItem {
	baseComponent?: ComponentType<IInputBuilderBaseComponentProps>;
	componentList?: IInputBuilderComponent[];
}

/**
 * @description A union type of all possible input builder type values.
 */
export type InputBuilderValue =
	(typeof INPUT_BUILDER_TYPES)[keyof typeof INPUT_BUILDER_TYPES];

/**
 * @description The main schema for the input builder.
 * It's a record where keys are input builder types and values
 * are either an array of configuration items or an empty object.
 */
export type IInputBuilderSchema = Record<
	InputBuilderValue,
	() => IInputBuilderItem[]
>;
