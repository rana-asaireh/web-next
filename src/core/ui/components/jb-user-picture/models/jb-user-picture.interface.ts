export interface IJbUserPicture {
	userPictureData: {
		srcImage?: string;
		isLocalImage?: boolean;
		withDefaultImage?: boolean;
		isThumbnail?: boolean;
	};
	height?: number | string;
	width?: number | string;
	iconSize?: number;
}
