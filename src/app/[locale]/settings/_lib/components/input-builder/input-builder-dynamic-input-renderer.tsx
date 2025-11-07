import {ReactNode} from 'react';
import {
	IInputBuilderSchema,
	InputBuilderValue
} from '@settings/_lib/models/input-builder/input-builder.interface';
import {useFormContext, useWatch} from 'react-hook-form';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getPrefixedFieldName} from '@settings/_lib/utils/question-builder-schema';
import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';

/**
 * Dynamically renders form inputs based on the selected input type from the form context.
 *
 * This component listens for changes to the 'inputType' field in the form. When the
 * input type changes, it looks up the corresponding configuration in the `inputBuilderSchema`
 * and renders the appropriate components.
 *
 * The rendering logic supports two main structures for each configuration:
 * 1.  **With `baseComponent`**: A wrapper component that contains a list of child components.
 *     The `componentList` is rendered inside this `baseComponent`.
 * 2.  **Without `baseComponent`**: A flat list of components that are rendered directly.
 *
 * Each item in the `componentList` can be either a custom React component or an input
 * schema to be rendered by `KbInputsRenderer`.
 *
 * @param {object} props - The component props.
 * @param {IInputBuilderSchema} props.inputBuilderSchema - The schema defining the dynamic inputs for different input types.
 * @param {string} [props.fieldNamePrefix] - An optional prefix for field names to support nested forms.
 * @returns {ReactNode} The rendered dynamic inputs, or `null` if no input type is selected.
 */
const InputBuilderDynamicInputRenderer = ({
	inputBuilderSchema,
	fieldNamePrefix
}: {
	inputBuilderSchema: IInputBuilderSchema;
	fieldNamePrefix?: string;
}): ReactNode => {
	const typeFieldPrefix = getPrefixedFieldName('type', fieldNamePrefix);
	const {control} = useFormContext<{[typeFieldPrefix]: InputBuilderValue}>();
	const typeFieldName = getPrefixedFieldName('type', fieldNamePrefix);
	const selectedInputType = useWatch({
		control,
		name: typeFieldName,
		defaultValue: InputBuilderTypes.TEXT_INPUT
	});

	if (!selectedInputType) {
		return null;
	}

	const inputTypeConfig = inputBuilderSchema?.[selectedInputType]?.();

	return inputTypeConfig?.map(
		(
			{componentList, baseComponent: BaseComponent, baseComponentProps},
			index
		) => {
			const renderedComponentList = componentList?.map(
				(component, subIndex) => {
					const {
						inputSchema,
						component: DynamicComponent,
						props
					} = component;
					if (DynamicComponent) {
						return (
							<DynamicComponent
								key={`sub-${subIndex}-${fieldNamePrefix}`}
								{...props}
							/>
						);
					}
					if (inputSchema) {
						return (
							<KbInputsRenderer
								key={`sub-${subIndex}-${fieldNamePrefix}`}
								inputSchema={inputSchema}
							/>
						);
					}

					return null;
				}
			);

			if (BaseComponent) {
				return (
					<BaseComponent
						key={`base-${index}-${fieldNamePrefix}`}
						{...baseComponentProps}
					>
						{renderedComponentList}
					</BaseComponent>
				);
			}

			return renderedComponentList;
		}
	);
};

export default InputBuilderDynamicInputRenderer;
