import {ReactNode} from 'react';
import {IInputBuilderSchema} from '@settings/_lib/models/input-builder/input-builder.interface';
import {useFormContext, useWatch} from 'react-hook-form';
import {KbInputsRenderer} from '@bloovo/web-core/ui';

const InputBuilderDynamicInputRenderer = ({
	inputBuilderSchema
}: {
	inputBuilderSchema: IInputBuilderSchema;
}): ReactNode => {
	const {control} = useFormContext();
	const selectedInputType = useWatch({
		control,
		name: 'inputType'
	});
	const inputTypeConfig = inputBuilderSchema?.[selectedInputType]?.();

	/**
	 * The `inputTypeConfig` can have two possible structures:
	 *
	 * 1. **With a `baseComponent`**:
	 *    Each item in the array includes:
	 *      - `baseComponent`: a wrapper React component
	 *      - `componentList`: an array of child components or input schemas
	 *    → In this case, we render the `componentList` inside the `baseComponent`.
	 *
	 * 2. **Without a `baseComponent`**:
	 *    Each item contains only a `componentList` (array of components or input schemas)
	 *    → Here, we render all components directly without wrapping them in a base component.
	 *
	 * For each component:
	 *    - If it defines a `component`, render it directly.
	 *    - If it defines an `inputSchema`, render it using `KbInputsRenderer`.
	 */

	return inputTypeConfig?.map(
		({componentList, baseComponent: BaseComponent}, index) => {
			const renderedComponentList = componentList?.map(
				(component, idx) => {
					const {
						inputSchema,
						component: DynamicComponent,
						props
					} = component;
					if (DynamicComponent) {
						return (
							<DynamicComponent key={`sub-${idx}`} {...props} />
						);
					}
					if (inputSchema) {
						return (
							<KbInputsRenderer
								key={`sub-${idx}`}
								inputSchema={inputSchema}
							/>
						);
					}

					return null;
				}
			);

			if (BaseComponent) {
				return (
					<BaseComponent key={`base-${index}`}>
						{renderedComponentList}
					</BaseComponent>
				);
			}

			return renderedComponentList;
		}
	);
};

export default InputBuilderDynamicInputRenderer;
