import {ChildNode, Element} from 'domhandler';
import React, {ReactNode} from 'react';

export const generateHeadContent = ({domNode}: {domNode: Element}): React.JSX.Element => {
	return (
		<div>
			{domNode?.children?.map((child, index) => {
				if (child.type === 'tag' && child.attribs && child.tagName !== 'meta') {
					return generateHeadTags({child, index});
				}
				if (child.type === 'style' && child?.children?.[0]?.type === 'text') {
					return generateStyleTag({child, index});
				}

				return ''; // Return null if the child is not a tag
			})}
		</div>
	);
};

export const generateStyleTag = ({child, index}: {child: ChildNode; index: number}): ReactNode => {
	if (child.type === 'style' && child?.children?.[0]?.type === 'text') {
		return <style key={index}>{child.children?.[0]?.data}</style>;
	}
};

export const generateHeadTags = ({child, index}: {child: ChildNode; index: number}): ReactNode => {
	if (child.type === 'tag' && child.attribs && child.tagName !== 'meta' && child.tagName !== 'title') {
		const Tag = child.tagName;

		return React.createElement(Tag, {
			key: index,
			...child.attribs // Spread the attributes
		});
	}
};

export const checkIfCustomComponent = ({word}: {word: string}): boolean => {
	return /^[A-Z]/.test(word.charAt(0));
};

export const stopEventDefaultPropagation = (e: React.MouseEvent): void => {
	e.stopPropagation();
	e.preventDefault();
};
