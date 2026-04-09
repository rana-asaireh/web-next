import {GridColProps} from '@mantine/core';

export interface IDashboardComponent {
	id: string;
	title: string;
	isHidden: boolean;
	gridColProps?: GridColProps;
}

export interface IDashboardSection {
	id: string;
	title: string;
	isHidden: boolean;
	hideTitle?: boolean;
	components: IDashboardComponent[];
}

export interface IDashboardLayout {
	sections: IDashboardSection[];
}
