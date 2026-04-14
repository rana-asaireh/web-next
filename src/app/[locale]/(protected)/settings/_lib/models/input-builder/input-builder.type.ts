import {IInputBuilderBaseComponentProps} from './input-builder.interface';

/**
 * Union type representing the props for components used in the Input Builder.
 *
 * - Add specific component prop types here as the builder grows
 *   (e.g., ITextInputProps, ISelectInputProps, etc.).
 * - Currently, it defaults to IInputBuilderBaseComponentProps,
 *   which is the base props shared by all Input Builder components.
 */
export type InputBuilderPropsType = IInputBuilderBaseComponentProps;
