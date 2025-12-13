import React, {FunctionComponent} from 'react';
import parse, {domToReact} from 'html-react-parser';
import {checkIfCustomComponent, generateHeadContent} from '@core-adapter/_lib/utils/html-renderer';

/**
 * Renders an HTML string into React elements, allowing for the replacement of
 * specific HTML tags with custom React components.
 *
 * It parses the input `htmlString` and replaces recognized custom tags
 * (as defined in `preDefinedElementsToRender`) with their corresponding
 * React components. Standard HTML tags are rendered as usual.
 *
 * @param props - The component's props.
 * @param props.htmlString - The HTML string to be rendered. Defaults to an empty string.
 * @param props.preDefinedElementsToRender - An object mapping custom tag names
 * to React FunctionComponent implementations. These components will be used
 * to render the corresponding custom tags found in `htmlString`.
 * @returns React elements generated from the HTML string, or a single element.
 *
 * @example
 * ```tsx
 * import React, { FunctionComponent } from 'react';
 * import { KbHtmlRenderer } from './kb-html-renderer';
 *
 * const MyCustomComponent: FunctionComponent<{ text: string }> = ({ text }) => {
 *   return <strong>{text}</strong>;
 * };
 *
 * const App = () => {
 *   const htmlContent = `
 *     <div>
 *       <p>This is a paragraph.</p>
 *       <my-custom-component text="Hello from custom component!"></my-custom-component>
 *     </div>
 *   `;
 *
 *   const customElements = {
 *     'my-custom-component': MyCustomComponent,
 *   };
 *
 *   return (
 *     <KbHtmlRenderer
 *       htmlString={htmlContent}
 *       preDefinedElementsToRender={customElements}
 *     />
 *   );
 * };
 *
 * export default App;
 * ```
 */

export const KbHtmlRenderer = ({
	htmlString = '',
	preDefinedElementsToRender
}: {
	htmlString: string;
	preDefinedElementsToRender: {[key: string]: FunctionComponent};
}): ReturnType<typeof domToReact> => {
	return parse(htmlString, {
		htmlparser2: {
			lowerCaseTags: false
		},
		replace(domNode) {
			if (domNode.type === 'tag') {
				if (domNode?.name.includes('head')) {
					return generateHeadContent({domNode});
				}

				// Check if the tag is in preDefinedElementsToRender first (for lowercase custom tags like survey-builder-logo)
				const tagName = domNode.tagName as keyof typeof preDefinedElementsToRender;
				const PreDefinedComponent = preDefinedElementsToRender?.[tagName];

				if (PreDefinedComponent) {
					return <PreDefinedComponent {...domNode.attribs} />;
				}

				if (checkIfCustomComponent({word: domNode.tagName})) {
					const Component =
						preDefinedElementsToRender?.[domNode.tagName as keyof typeof preDefinedElementsToRender];

					return Component ? <Component {...domNode.attribs} /> : <div />;
				}
			}
		}
	});
};
