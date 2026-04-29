import {
	IconFileText,
	IconCalendar,
	IconUpload,
	IconPhone,
	IconClock,
	IconFileDescriptionFilled,
	IconList,
	IconCopyCheckFilled,
	IconListDetails,
	IconFileCode
} from '@tabler/icons-react';
import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';
import {ReactNode} from 'react';

export const getInputBuilderIcon = (type: InputBuilderTypes): ReactNode => {
	switch (type) {
		case InputBuilderTypes.TEXT_INPUT:
			return <IconFileText />;
		case InputBuilderTypes.FREE_TEXT:
			return <IconFileDescriptionFilled />;
		case InputBuilderTypes.MULTIPLE_CHOICES:
			return <IconCopyCheckFilled />;
		case InputBuilderTypes.SINGLE_CHOICES:
			return <IconListDetails />;
		case InputBuilderTypes.DROPDOWN_LIST:
		case InputBuilderTypes.DROPDOWN_VALUES:
			return <IconList />;
		case InputBuilderTypes.DATE:
			return <IconCalendar />;
		case InputBuilderTypes.UPLOAD:
			return <IconUpload />;
		case InputBuilderTypes.PHONE:
			return <IconPhone />;
		case InputBuilderTypes.TIME_PICKER:
			return <IconClock />;
		case InputBuilderTypes.EDITOR:
			return <IconFileCode />;
		default:
			return <IconFileText />;
	}
};
