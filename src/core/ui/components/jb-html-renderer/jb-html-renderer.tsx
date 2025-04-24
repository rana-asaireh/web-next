import React, {FunctionComponent} from 'react';
import parse, {domToReact} from 'html-react-parser';
import {
	checkIfCustomComponent,
	generateHeadContent
} from '@core/utils/html-renderer';

export const JbHtmlRenderer = ({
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

				if (checkIfCustomComponent({word: domNode.tagName})) {
					const Component =
						preDefinedElementsToRender?.[
							domNode.tagName as keyof typeof preDefinedElementsToRender
						];

					return Component ? (
						<Component {...domNode.attribs} />
					) : (
						<div />
					);
				}
			}
		}
	});
};
