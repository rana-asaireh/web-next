import {InputSchema} from '@core/ui/components/models/input-base.type';
import {IconProps, Icon} from '@tabler/icons-react';
import React from 'react';

export interface IEditProfileSection {
	title: string;
	fields: InputSchema[];
}

export interface IEmployerMainEditInputsProfileFormProps {
	sections: IEditProfileSection[];
	socialMediaSchema?: {
		icon: React.ForwardRefExoticComponent<
			IconProps & React.RefAttributes<Icon>
		>;
		field: InputSchema;
	}[];
	onFileUploadStart: ({key}: {key: string}) => void;
	onFileUploadEnd: ({key}: {key: string}) => void;
	onFileDeleted?: ({fileId}: {fileId: string}) => void;
}
