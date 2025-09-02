/* eslint-disable max-lines */
import jsPDF from 'jspdf';
import {IApplicant} from '@jobs/_lib/models/applicant.interface';
import facebookIcon from '@public/images/social/facebook.svg';
import instagramIcon from '@public/images/social/instagram.svg';
import linkedInIcon from '@public/images/social/linkedin.svg';
import xIcon from '@public/images/social/x.svg';
import {AlignType} from '@users/_lib/models/user-profile-template.type';
import {infoColorsArray, miscColorsArray} from '@bloovo/web-core/theme';
import {
	convertImageToBase64,
	formatDate,
	getDataTranslation,
	getStreamableFileUrl,
	getValidUserPicture,
	isTextArabic
} from '@bloovo/web-core/utils';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {ITranslatedEntity} from '@bloovo/web-core/ui';
import {ISharedProfileCard} from '@users/_lib/models/shared-profile.interface';
import {useTranslations} from 'next-intl';
import {StaticImageData} from 'next/image';

export const getPositionX = ({
	positionX,
	isArabic,
	pageWidth
}: {
	positionX: number;
	isArabic: boolean;
	pageWidth: number;
}): number => {
	if (isArabic) {
		return pageWidth - positionX;
	} else {
		return positionX;
	}
};

//draw the line in language and skills section
export const drawProgressBar = ({
	positionX,
	level,
	title,
	setDynamicFont,
	doc,
	isArabic,
	currentHeight,
	align,
	progressBarConfig
}: {
	positionX: number;
	level: string;
	title: string;
	setDynamicFont: ({
		text,
		weight,
		doc
	}: {
		text?: string;
		weight?: string;
		doc: jsPDF;
	}) => void;
	doc: jsPDF;
	isArabic: boolean;
	currentHeight: number;
	align: AlignType;
	progressBarConfig: {
		x: number;
		width: number;
		height: number;
		gap: number;
		segmentWidth: number;
		ySpacing: number;
	};
}): void => {
	//title for the segment
	setDynamicFont({text: title, weight: 'normal', doc});
	doc?.setFontSize(8);
	doc?.setTextColor(miscColorsArray[5]);
	const titlePositionX = isArabic ? positionX + 77 : positionX;
	doc?.text(title, titlePositionX, currentHeight + 2, {align});

	//shape for the segment
	const activeSegments =
		level === 'beginner' ? 1 : level === 'intermediate' ? 2 : 3;

	for (let i = 0; i < 3; i++) {
		const index = !isArabic ? i : 2 - i;
		doc?.setFillColor(
			index < activeSegments ? infoColorsArray[5] : '#e9ecef'
		);
		const radius = 1;
		const xPos =
			positionX +
			i * (progressBarConfig.segmentWidth + progressBarConfig.gap);
		doc?.roundedRect(
			xPos,
			currentHeight + 5,
			progressBarConfig.segmentWidth,
			progressBarConfig.height,
			radius,
			radius,
			'F'
		);
	}
};

export const setDynamicFont = ({
	text = '',
	weight = 'normal',
	doc
}: {
	text?: string;
	weight?: string;
	doc: jsPDF;
}): void => {
	if (isTextArabic({text})) {
		doc?.setFont('ArabicFont', 'normal');
	} else {
		doc?.setFont('helvetica', weight);
	}
};

// export const addPageDesign = async ({doc,backgroundUrl,pageWidth,pageHeight,marginX,logoUrl,marginY,isArabic,getNumberOfPage}:{doc:jsPDF,backgroundUrl:string,pageWidth:number,pageHeight:number,marginX:number,logoUrl:string,marginY:number,isArabic:boolean,getNumberOfPage:({positionX}: {positionX: number})=>void}) => {
// 	//Background and logo
// 	doc?.addImage(backgroundUrl, 'PNG', 0, 0, pageWidth, pageHeight);
// 	const positionX = pageWidth - marginX;
// 	doc?.addImage(
// 		logoUrl,
// 		'PNG',
// 		getPositionX({positionX: isArabic ? positionX : positionX - 25,pageWidth,isArabic}),
// 		marginY,
// 		25,
// 		8
// 	);
// 	//Add number of page
// 	getNumberOfPage({positionX});
// };
//
// //Number of page
// export const getNumberOfPage = ({positionX,doc}: {positionX: number,doc:jsPDF}):void => {
//   setDynamicFont({});
//   currentHeight = marginY + 15;
//   const currentPage = doc?.internal?.pages?.length - 1 || 1;
//   doc?.setTextColor(miscColorsArray[5]);
//   doc?.setFontSize(9);
//   doc?.text(
//     `${currentPage}`,
//     getPositionX({positionX,isArabic,pageWidth}),
//     pageHeight - marginY + 5,
//     {
//       align: isArabic ? 'left' : 'right'
//     }
//   );
// };

export const addSingleInformationHelper = ({
	doc,
	key,
	value,
	isArabic,
	marginX,
	pageWidth,
	currentHeight,
	align
}: {
	doc: jsPDF;
	key: string;
	value: string | number | undefined;
	isArabic: boolean;
	marginX: number;
	pageWidth: number;
	currentHeight: number;
	align: AlignType;
}): void => {
	doc?.setTextColor(miscColorsArray[4]);
	doc?.setFontSize(10);
	setDynamicFont({text: key, weight: 'bold', doc});
	const keyText = isArabic ? `:${key}   •` : `•   ${key}:`;
	doc?.text(
		keyText,
		getPositionX({positionX: marginX, isArabic, pageWidth}),
		currentHeight,
		{
			align
		}
	);
	if (value) {
		const positionXAfterKeyWidth = doc.getTextWidth(keyText) + 1;
		setDynamicFont({text: `${value}`, weight: 'light', doc});
		doc?.text(
			`${value}`,
			getPositionX({
				positionX: marginX + positionXAfterKeyWidth,
				pageWidth,
				isArabic
			}),
			currentHeight,
			{align, isOutputRtl: isArabicOutput({text: `${value}`, isArabic})}
		);
	}
};

export const isArabicOutput = ({
	text,
	isArabic
}: {
	text: string;
	isArabic: boolean;
}): boolean => isTextArabic({text}) && isArabic;

export const addIssueDate = ({
	locale,
	isArabic,
	doc,
	pageWidth,
	marginX,
	pageHeight,
	marginY,
	t
}: {
	t: ITranslateFunction;
	isArabic: boolean;
	doc: jsPDF;
	pageWidth: number;
	marginX: number;
	pageHeight: number;
	marginY: number;
	locale: string;
}): void => {
	const todayDate = formatDate({
		dateString: new Date(),
		locale
	});
	const issueDate = t('issue_date', {
		date: isArabic ? `  ${todayDate}` : todayDate
	});
	doc?.setTextColor(miscColorsArray[5]);
	doc?.setFontSize(9);
	setDynamicFont({text: issueDate, weight: 'bold', doc});
	doc?.text(
		issueDate,
		getPositionX({positionX: pageWidth - marginX, isArabic, pageWidth}),
		pageHeight - (marginY + 10),
		{
			align: isArabic ? 'left' : 'right',
			isOutputRtl: isArabicOutput({text: issueDate, isArabic})
		}
	);
};

// Return the value for key that accept ITranslatedEntity
export const getValueByKey = ({
	key,
	locale
}: {
	key: ITranslatedEntity;
	locale: string;
}): string => {
	return getDataTranslation({
		field: key,
		defaultValue: key?.name,
		locale
	});
};

// This function checks if there is enough space on the current page.
// If the space is not enough, it adds a new page to the PDF and applies the page design.
export const checkPageSpace = async ({
	increment,
	currentHeight,
	pageHeight,
	marginY,
	doc,
	pageWidth,
	isArabic,
	getNumberOfPage,
	marginX,
	backgroundUrl,
	logoUrl
}: {
	increment: number;
	currentHeight: number;
	pageHeight: number;
	marginY: number;
	doc: jsPDF;
	backgroundUrl: string;
	pageWidth: number;
	marginX: number;
	isArabic: boolean;
	getNumberOfPage: ({positionX}: {positionX: number}) => void;
	logoUrl: string;
}): Promise<void> => {
	if (currentHeight + increment > pageHeight - marginY) {
		doc?.addPage();
		await addPageDesign({
			doc,
			pageHeight,
			marginY,
			getNumberOfPage,
			marginX,
			logoUrl,
			backgroundUrl,
			isArabic,
			pageWidth
		});
	}
};

/**
 * This function displays text on a PDF document with wrapping and optional prefix.
 * It splits the provided text into multiple lines if it exceeds the specified maximum width.
 * @returns {number} The updated Y position after the text has been displayed, accounting for all lines of wrapped text.
 */
export const displayTextWithWrap = ({
	doc,
	marginX,
	align,
	pageWidth,
	isArabic,
	text,
	positionX,
	positionY,
	prefix = '',
	maxWidth,
	weight = 'normal',
	lineHeight = 0
}: {
	doc: jsPDF;
	marginX: number;
	align: AlignType;
	pageWidth: number;
	isArabic: boolean;
	text: string;
	positionX: number;
	positionY: number;
	prefix?: string;
	maxWidth: number;
	weight?: string;
	lineHeight?: number;
}): number => {
	const linesOfWrappedText = doc?.splitTextToSize(
		text,
		maxWidth - marginX * 2
	);
	setDynamicFont({text, weight, doc});
	linesOfWrappedText.forEach((line: string, index: number) => {
		const firstLine = index === 0;
		const indexPositionY = positionY + index * 5;
		if (firstLine) {
			//add prefix in first line only
			const firstLineText = isArabic
				? `${line}${prefix}`
				: `${prefix}${line}`;
			doc?.text(
				firstLineText,
				getPositionX({positionX, isArabic, pageWidth}),
				indexPositionY,
				{
					align,
					isOutputRtl: isArabicOutput({text: firstLineText, isArabic})
				}
			);
		} else {
			doc?.text(
				line,
				getPositionX({positionX, isArabic, pageWidth}),
				indexPositionY + lineHeight,
				{
					align,
					isOutputRtl: isArabicOutput({text: line, isArabic})
				}
			);
		}
	});

	return positionY + linesOfWrappedText.length * 5;
};
export const getUserPicture = ({
	profilePicture,
	gender
}: {
	profilePicture?: string;
	gender: string;
}): string => {
	const pictureUrl = profilePicture
		? getStreamableFileUrl({id: profilePicture})
		: undefined;

	return getValidUserPicture({
		pictureUrl,
		gender,
		bgFemale: undefined as unknown as StaticImageData,
		bgMale: undefined as unknown as StaticImageData
	});
};

export const addTitleWithDateHelper = ({
	doc,
	date,
	title,
	align,
	pageWidth,
	isArabic,
	marginX,
	currentHeight
}: {
	doc: jsPDF;
	title?: string;
	align: AlignType;
	isArabic: boolean;
	marginX: number;
	pageWidth: number;
	date?: string;
	currentHeight: number;
}): number => {
	doc?.setFontSize(10);
	doc?.setTextColor(infoColorsArray[5]);
	setDynamicFont({text: title, weight: 'bold', doc});
	const positionY = displayTextWithWrap({
		align,
		doc,
		isArabic,
		marginX,
		pageWidth,
		text: title || '',
		positionX: marginX,
		positionY: currentHeight,
		maxWidth: 100,
		weight: 'bold'
	});
	setDynamicFont({text: date, weight: 'bold', doc});
	doc?.setTextColor(miscColorsArray[4]);
	if (date) {
		doc?.text(
			date,
			getPositionX({positionX: pageWidth - marginX, isArabic, pageWidth}),
			currentHeight,
			{
				align: isArabic ? 'left' : 'right'
			}
		);
	}

	return positionY;
};

export const getSharedProfileCards = (
	cvUrl: string | undefined,
	profileVideoUrl: string | undefined,
	t: ReturnType<typeof useTranslations>,
	SHARED_PROFILE_ICONS: Record<string, string>,
	openVideoModal: () => void
): ISharedProfileCard[] =>
	[
		cvUrl && {
			key: 'cv',
			label: t('my_cv'),
			iconSrc: SHARED_PROFILE_ICONS.CV,
			url: cvUrl,
			alt: 'CV Icon'
		},
		profileVideoUrl && {
			key: 'video',
			label: t('my_video'),
			iconSrc: SHARED_PROFILE_ICONS.VIDEO,
			onClick: openVideoModal,
			alt: 'Video Icon'
		}
	].filter(Boolean) as ISharedProfileCard[];

/*Sections Methods*/

export const addPageDesign = async ({
	doc,
	backgroundUrl,
	pageHeight,
	pageWidth,
	isArabic,
	marginX,
	logoUrl,
	marginY,
	getNumberOfPage
}: {
	marginY: number;
	logoUrl: string;
	doc: jsPDF;
	backgroundUrl: string;
	pageWidth: number;
	pageHeight: number;
	marginX: number;
	isArabic: boolean;
	getNumberOfPage: ({positionX}: {positionX: number}) => void;
}): Promise<void> => {
	//Background and logo
	doc?.addImage(backgroundUrl, 'PNG', 0, 0, pageWidth, pageHeight);
	const positionX = pageWidth - marginX;
	doc?.addImage(
		logoUrl,
		'PNG',
		getPositionX({
			positionX: isArabic ? positionX : positionX - 25,
			pageWidth,
			isArabic
		}),
		marginY,
		25,
		8
	);
	//Add number of page
	getNumberOfPage({positionX});
};

export const getContactInformation = async ({
	positionX,
	doc,
	data,
	locale,
	pageWidth,
	isArabic,
	currentHeight,
	align,
	t
}: {
	positionX: number;
	doc: jsPDF;
	data: IApplicant;
	locale: string;
	pageWidth: number;
	isArabic: boolean;
	currentHeight: number;
	align: AlignType;
	t: ITranslateFunction;
}): Promise<void> => {
	//this is the list of contact information, added in new array to loop into exist one only
	const contactInfo = [
		data?.currentCityOfResidence && data?.currentCountryOfResidence
			? `${getValueByKey({key: data?.currentCityOfResidence, locale})}${t('comma')} ${getValueByKey({key: data?.currentCountryOfResidence, locale})}`
			: null,
		data?.email || null,
		data?.mobileNumber || null
	]?.filter(Boolean);

	if (contactInfo?.length > 0) {
		let infoPositionX = positionX;
		contactInfo?.forEach((info) => {
			setDynamicFont({
				text: '•',
				doc
			});
			doc?.setFontSize(13);
			doc?.setTextColor(infoColorsArray[5]);
			doc?.text(
				'•',
				getPositionX({positionX: infoPositionX, pageWidth, isArabic}),
				currentHeight + (isArabic ? 0.9 : 0.8),
				{align}
			);
			setDynamicFont({
				text: `${info}`,
				doc
			});
			doc?.setFontSize(8);
			doc?.setTextColor(miscColorsArray[4]);
			doc?.text(
				info as string,
				getPositionX({
					positionX: infoPositionX + 2.5,
					isArabic,
					pageWidth
				}),
				currentHeight,
				{
					align,
					isOutputRtl: isArabicOutput({
						text: info as string,
						isArabic
					})
				}
			);
			const textWidth = doc.getTextWidth(info as string);
			infoPositionX += textWidth + 7;
		});

		await getSocialSection({
			infoPositionX,
			doc,
			data,
			locale,
			currentHeight,
			isArabic,
			pageWidth
		});
	}
};
const getSocialSection = async ({
	infoPositionX,
	doc,
	data,
	pageWidth,
	isArabic,
	currentHeight
}: {
	infoPositionX: number;
	doc: jsPDF;
	data: IApplicant;
	locale: string;
	pageWidth: number;
	isArabic: boolean;
	currentHeight: number;
}): Promise<void> => {
	const profileSocialMediaButtons = [
		{icon: facebookIcon, url: data?.socialLinks?.facebookUrl},
		{icon: xIcon, url: data?.socialLinks?.xUrl},
		{icon: linkedInIcon, url: data?.socialLinks?.linkedinUrl},
		{icon: instagramIcon, url: data?.socialLinks?.instagramUrl}
	];
	let currentX = getPositionX({
		positionX: infoPositionX + (isArabic ? 5 : 0),
		pageWidth,
		isArabic
	});
	for (const item of profileSocialMediaButtons) {
		if (!item.url) continue;
		const iconBaseUrl = await convertImageToBase64({
			src: item?.icon?.src
		});
		doc.addImage(iconBaseUrl, 'PNG', currentX, currentHeight - 4, 5, 5);
		doc.link(currentX, currentHeight - 4, 5, 5, {
			url: item.url
		});
		if (isArabic) {
			currentX -= 8;
		} else {
			currentX += 8;
		}
	}
};
