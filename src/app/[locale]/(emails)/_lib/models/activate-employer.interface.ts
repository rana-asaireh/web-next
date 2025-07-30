import {ForwardRefExoticComponent, RefAttributes} from 'react';
import {Icon, IconProps} from '@tabler/icons-react';
import {ITranslateFunction} from '@bloovo/web-core/models';

export interface IGetActivateEmployerData {
	title: string;
	message: string;
	color: string;
	link: string;
	IconComponent: ForwardRefExoticComponent<IconProps & RefAttributes<Icon>>;
}

export interface IUseActivateEmployer {
	activateEmployerLoading: boolean;
	getActivateEmployerData: ({
		t
	}: {
		t: ITranslateFunction;
	}) => IGetActivateEmployerData;
}
