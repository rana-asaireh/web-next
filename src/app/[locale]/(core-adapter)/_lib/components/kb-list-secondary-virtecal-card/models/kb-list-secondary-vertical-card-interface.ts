import {IKbListCardItem, IKbModalSchema} from '@bloovo/web-core/ui';
import {TextProps} from '@mantine/core';
import {ITranslateFunction} from '@bloovo/web-core/models';

export interface IKbListSecondaryVerticalCard {
	imageSrc?: string;
	requiredPermissions?: {
		add: string[];
		edit: string[];
		deleteRestore: string[];
	};
	item: IKbListCardItem;
	allowedUserTypes: string[];
	title?: string;
	itemTitle?: string;
	subTitle?: string;
	titleSchema?: TextProps;
	subTitleSchema?: TextProps;
	withBorder?: boolean;
	withActions?: boolean;
	background?: string;
	actionsModalSchema?: IKbModalSchema;
	t: ITranslateFunction;
	wrapperRadius?: string;
	withTooltip?: boolean;
	onClickDeleteButton: ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
	onClickEditButton: ({item}: {item: IKbListCardItem}) => void;
	hasPermission: ({
		requiredPermissions
	}: {
		requiredPermissions: string[];
	}) => boolean;
	isAllowedUserTypeToPerformAction: ({
		userTypes
	}: {
		userTypes: string[];
	}) => boolean;
	onClickPreviewButton?: () => void;
}
