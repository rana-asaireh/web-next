import {RefObject} from 'react';

export interface IUseKbMainLayout {
	cardRef: RefObject<HTMLDivElement | null>;
	footerRef: RefObject<HTMLElement | null>;
}
