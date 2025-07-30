import {Errors} from '@bloovo/web-core/models';
import {ISocialLinks} from '@users/_lib/models/employer-profile.interface';
import {
	IProfileCV,
	IProfileVideo,
	IProfileFileDetails
} from '@users/_lib/models/user.interface';
import {IKbModalSchema} from '@bloovo/web-core/ui';

export interface ISocialItem {
	url: string;
	Icon: string;
	key: string;
}

export interface ISocialItemWithDisplay extends ISocialItem {
	displayName: string;
}

export interface IProfileBasicInfo {
	fullName?: string;
	currentJobTitle?: string;
	email?: string;
	mobileNumber?: string;
}

export interface IBaseProfileData extends IProfileBasicInfo {
	profilePictureUrl?: string;
	socialButtons: ISocialItemWithDisplay[];
}

export interface ISharedProfile
	extends Omit<IBaseProfileData, 'profilePictureUrl' | 'socialButtons'> {
	_id: string;
	firstName: string;
	lastName: string;
	organization: string;
	website: string;
	socialLinks: ISocialLinks;
	profilePicture: IProfileFileDetails;
	cv: IProfileCV;
	profileVideo?: IProfileVideo;
}

export type IProfileHeaderProps = IBaseProfileData;

export interface ISocialIconsModalProps {
	opened: boolean;
	setOpened: (open: boolean) => void;
}

export interface ISharedProfileCard {
	key: string;
	label: string;
	iconSrc: string;
	alt: string;
	url?: string;
	onClick?: () => void;
}

export interface IProfileCardProps {
	sharedProfileCardInfo: ISharedProfileCard;
}

export interface IVirtualContactFileData extends IBaseProfileData {
	socialLinks?: ISocialItemWithDisplay[];
}

export interface IUseVirtualContactFileReturn {
	handleDownloadVirtualContactFile: (
		data: IVirtualContactFileData
	) => Promise<void>;
	generateVirtualContactFileContent: (
		data: IVirtualContactFileData
	) => Promise<string>;
	loading: boolean;
	error: Errors | null;
}

export interface IUseSharedProfileReturn extends IBaseProfileData {
	profileVideoUrl?: string;
	cvUrl?: string;
	videoModalOpen: boolean;
	setVideoModalOpen: (open: boolean) => void;
	handleDownloadVirtualContactFile: () => Promise<void>;
	isLoading: boolean;
	profilePictureUrl: string;
}

export interface IVideoModalReturn {
	videoModalOpen: boolean;
	videoModalSchema: IKbModalSchema;
	openVideoModal: () => void;
	closeVideoModal: () => void;
}
