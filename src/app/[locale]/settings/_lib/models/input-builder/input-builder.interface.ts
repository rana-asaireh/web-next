import {ComponentType, ReactNode} from 'react';
import {InputSchema} from '@bloovo/web-core/ui';
import {InputBuilderPropsType} from './input-builder.type';
import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';

export interface IInputBuilderBaseComponentProps {
	children?: ReactNode;
	fieldNamePrefix?: string;
}

/**
 * @description Represents a component within the componentList array.
 * It can either be a component with props or an input schema.
 */
type IInputBuilderComponent =
	| {
			inputSchema: InputSchema;
			component?: never;
			props?: InputBuilderPropsType;
	  }
	| {
			component: ComponentType<InputBuilderPropsType>;
			inputSchema?: never;
			props?: InputBuilderPropsType;
	  };

/**
 * @description Represents a configuration item for a specific input builder type.
 */
export interface IInputBuilderItem {
	baseComponent?: ComponentType<IInputBuilderBaseComponentProps>;
	baseComponentProps?: IInputBuilderBaseComponentProps;
	componentList?: IInputBuilderComponent[];
}

/**
 * @description A union type of all possible input builder type values.
 */
export type InputBuilderValue = `${InputBuilderTypes}`;

/**
 * @description The main schema for the input builder.
 * It's a record where keys are input builder types and values
 * are either an array of configuration items or an empty object.
 */
export type IInputBuilderSchema = Partial<
	Record<InputBuilderValue, () => IInputBuilderItem[]>
>;
