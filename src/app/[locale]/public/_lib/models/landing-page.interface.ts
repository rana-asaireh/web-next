import {Root} from 'react-dom/client';

export interface IHTMLElementWithRoot extends HTMLElement {
	_reactRoot?: Root;
}

export interface IDynamicComponentRendererProps {
	selector: string;
	locale?: string;
	messages?: Record<string, string>;
	children: React.ReactNode;
}
