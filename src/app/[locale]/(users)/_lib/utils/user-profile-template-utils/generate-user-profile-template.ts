/* eslint-disable max-lines */
import backgroundImage from '@public/images/bg/background.webp';
import logoImage from '@public/images/logos/jobbit-logo.webp';

import jsPDF from 'jspdf';
import {IApplicant} from '@jobs/_lib/models/applicant.interface';
import {infoColorsArray, miscColorsArray} from '@bloovo/web-core/theme';
import {
	addIssueDate,
	addPageDesign,
	addSingleInformationHelper,
	addTitleWithDateHelper,
	checkPageSpace,
	displayTextWithWrap,
	drawProgressBar,
	getContactInformation,
	getPositionX,
	getUserPicture,
	getValueByKey,
	isArabicOutput,
	setDynamicFont
} from '@users/_lib/utils/user-profile-template-utils/user-profile-helpers';
import {
	getPersonalInformationData,
	getProfessionalInformationData,
	lineHeight,
	marginX,
	marginY,
	progressBarConfig
} from '@users/_lib/constants/user-profile-template';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {ITranslatedEntity} from '@bloovo/web-core/ui';
import {
	convertImageToBase64,
	convertFontToBase64,
	formatDate
} from '@bloovo/web-core/utils';

const arabicFontLight = '/fonts/FS-Albert-Arabic-Web-Light.ttf';
export const generateUserProfileTemplate = async ({
	data,
	locale,
	t
}: {
	data: IApplicant;
	locale: string;
	t: ITranslateFunction;
}): Promise<Blob | undefined> => {
	const personalInformation = getPersonalInformationData({t, data, locale});
	const professionalInformation = getProfessionalInformationData({
		t,
		data,
		locale
	});
	const doc = new jsPDF();
	if (!doc) return;
	const pageWidth = doc?.internal.pageSize.getWidth();
	const pageHeight = doc?.internal.pageSize.getHeight();
	let currentHeight = marginY;
	const isArabic = locale === 'AR';
	const align = isArabic ? 'right' : 'left';
	/*Resource Data*/
	const logoUrl = await convertImageToBase64({src: logoImage.src});
	const backgroundUrl = await convertImageToBase64({
		src: backgroundImage.src
	});
	const fontUrl = await convertFontToBase64(arabicFontLight);
	doc?.addFileToVFS('arabic-font.ttf', fontUrl);
	doc?.addFont('arabic-font.ttf', 'ArabicFont', 'normal');
	/*Helper Utility*/
	const addSectionTitle = ({
		title,
		positionX = marginX
	}: {
		title: string;
		positionX?: number;
	}) => {
		doc?.setFontSize(14);
		doc?.setTextColor(miscColorsArray[5]);
		setDynamicFont({text: title, weight: 'bold', doc});
		doc?.text(
			title?.toLocaleUpperCase(),
			getPositionX({positionX, pageWidth, isArabic}),
			currentHeight + 5,
			{
				align,
				isOutputRtl: isArabicOutput({text: title, isArabic})
			}
		);
		currentHeight += lineHeight + 3;
	};
	const addSubSectionTitle = ({subTitle}: {subTitle: string}) => {
		doc?.setFontSize(9);
		doc?.setTextColor(miscColorsArray[5]);
		setDynamicFont({text: subTitle, weight: 'bold', doc});
		doc?.text(
			subTitle,
			getPositionX({positionX: marginX, pageWidth, isArabic}),
			currentHeight,
			{
				align,
				isOutputRtl: isArabicOutput({text: subTitle, isArabic})
			}
		);
		currentHeight += lineHeight - 4;
	};
	const addSingleInformation = ({
		key,
		value,
		isLastItem
	}: {
		key: string;
		value?: string | number;
		isLastItem?: boolean;
	}) => {
		addSingleInformationHelper({
			key,
			value,
			align,
			currentHeight,
			isArabic,
			pageWidth,
			marginX,
			doc
		});
		if (!isLastItem) {
			currentHeight += lineHeight - 5;
		}
	};
	const addTitleWithDate = ({
		title,
		date
	}: {
		title?: string;
		date?: string;
	}) => {
		const positionY = addTitleWithDateHelper({
			date,
			title,
			marginX,
			isArabic,
			pageWidth,
			doc,
			align,
			currentHeight
		});
		currentHeight = positionY + 2;
	};
	//Number of page
	const getNumberOfPage = ({positionX}: {positionX: number}) => {
		setDynamicFont({doc});
		currentHeight = marginY + 15;
		const currentPage = doc?.internal?.pages?.length - 1 || 1;
		doc?.setTextColor(miscColorsArray[5]);
		doc?.setFontSize(9);
		doc?.text(
			`${currentPage}`,
			getPositionX({positionX, isArabic, pageWidth}),
			pageHeight - marginY + 5,
			{
				align: isArabic ? 'left' : 'right'
			}
		);
	};
	const getHeaderSection = async () => {
		//User Picture
		const profilePicture = getUserPicture({
			profilePicture: data?.profilePicture?._id,
			gender: data?.gender?.name
		});
		const imageSize = 35;
		doc?.addImage(
			profilePicture,
			'PNG',
			getPositionX({
				positionX: isArabic ? marginX + imageSize : marginX,
				pageWidth,
				isArabic
			}),
			currentHeight,
			imageSize,
			imageSize
		);
		currentHeight += lineHeight;
		const positionX = marginX + imageSize + 3;
		//Full Name
		setDynamicFont({text: data?.fullName, weight: 'bold', doc});
		doc?.setTextColor(miscColorsArray[5]);
		doc?.setFontSize(32);
		currentHeight =
			displayTextWithWrap({
				align,
				doc,
				isArabic,
				marginX,
				maxWidth: pageWidth,
				pageWidth,
				text: data?.fullName,
				positionX,
				positionY: currentHeight,
				weight: 'bold',
				lineHeight: 4
			}) + 5;
		//Functional Area
		const functionalArea = getValueByKey({
			key: data?.functionalArea,
			locale
		});

		setDynamicFont({
			text: functionalArea,
			weight: 'bold',
			doc
		});
		doc?.setTextColor(infoColorsArray[5]);
		doc?.setFontSize(10);
		doc?.text(
			functionalArea,
			getPositionX({positionX, isArabic, pageWidth}),
			currentHeight,
			{align}
		);
		currentHeight += lineHeight;
		//Contact Information
		await getContactInformation({
			positionX,
			data,
			locale,
			pageWidth,
			isArabic,
			currentHeight,
			doc,
			align,
			t
		});

		currentHeight += lineHeight;
	};
	const getAboutSection = () => {
		if (data?.about) {
			addSectionTitle({title: t('about')});
			doc?.setTextColor(miscColorsArray[4]);
			setDynamicFont({text: data?.about, doc});
			doc?.setFontSize(8);
			currentHeight =
				displayTextWithWrap({
					align,
					doc,
					isArabic,
					marginX,
					maxWidth: pageWidth,
					pageWidth,
					text: data?.about,
					positionX: marginX,
					positionY: currentHeight
				}) + 4;
		}
	};
	const getPersonalInformation = () => {
		addSectionTitle({title: t('personal_information')});
		personalInformation.forEach(({value, key, isLastItem}) => {
			addSingleInformation({
				key,
				value,
				isLastItem
			});
		});
		currentHeight += lineHeight;
	};
	const getProfessionalInformation = () => {
		addSectionTitle({title: t('professional_information')});
		professionalInformation.forEach(({key, value, isLastItem}) => {
			addSingleInformation({
				key,
				value,
				isLastItem
			});
		});
		currentHeight += lineHeight;
	};
	const getOtherInformation = async () => {
		await checkPageSpace({
			increment: lineHeight,
			getNumberOfPage,
			pageHeight,
			pageWidth,
			isArabic,
			marginX,
			logoUrl,
			backgroundUrl,
			marginY,
			doc,
			currentHeight
		});
		addSectionTitle({title: t('other_information')});
		const createdAtDate = formatDate({
			dateString: data?.createdAt,
			locale
		});
		addSingleInformation({
			key: t('registration_date'),
			value: data?.createdAt
				? isArabic
					? ` ${createdAtDate}`
					: createdAtDate
				: '-'
		});
		const lastSeenDate = formatDate({
			dateString: data?.lastLoginDate,
			locale
		});
		addSingleInformation({
			key: t('last_seen'),
			value: data?.lastLoginDate
				? isArabic
					? ` ${lastSeenDate}`
					: lastSeenDate
				: '-',
			isLastItem: true
		});
		currentHeight += lineHeight;
	};
	const getWorkExperience = async () => {
		if (!data?.workExperiences || !data?.workExperiences?.length) return;
		await checkPageSpace({
			increment: lineHeight,
			getNumberOfPage,
			pageHeight,
			pageWidth,
			isArabic,
			marginX,
			logoUrl,
			backgroundUrl,
			marginY,
			doc,
			currentHeight
		});
		addSectionTitle({title: t('work_experience')});
		for (const work of data?.workExperiences || []) {
			await checkPageSpace({
				increment: lineHeight,
				getNumberOfPage,
				pageHeight,
				pageWidth,
				isArabic,
				marginX,
				logoUrl,
				backgroundUrl,
				marginY,
				doc,
				currentHeight
			});
			const experienceDate = `${formatDate({
				dateString: work?.startDate,
				withDay: false,
				locale
			})} - ${
				work?.currentlyWorking
					? t('present')
					: formatDate({
						dateString: work?.endDate,
						withDay: false,
						locale
					}) || ''
			}`;
			addTitleWithDate({
				title: `${work?.jobTitle}${t('comma')} ${work?.company} - ${getValueByKey({key: work?.city, locale})}${t('comma')} ${getValueByKey({key: work?.country, locale})}`,
				date: experienceDate
			});
			await checkPageSpace({
				increment: lineHeight,
				getNumberOfPage,
				pageHeight,
				pageWidth,
				isArabic,
				marginX,
				logoUrl,
				backgroundUrl,
				marginY,
				doc,
				currentHeight
			});
			addSubSectionTitle({
				subTitle: getValueByKey({key: work?.sector, locale})
			});
			addSubSectionTitle({
				subTitle: getValueByKey({key: work?.functionalArea, locale})
			});
			if (work?.rolesAndResponsibilities?.length) {
				await checkPageSpace({
					increment: lineHeight,
					getNumberOfPage,
					pageHeight,
					pageWidth,
					isArabic,
					marginX,
					logoUrl,
					backgroundUrl,
					marginY,
					doc,
					currentHeight
				});
				addSubSectionTitle({subTitle: t('roles_and_responsibilities')});
				currentHeight += 2;
				await checkPageSpace({
					increment: lineHeight,
					getNumberOfPage,
					pageHeight,
					pageWidth,
					isArabic,
					marginX,
					logoUrl,
					backgroundUrl,
					marginY,
					doc,
					currentHeight
				});
				for (const role of work.rolesAndResponsibilities) {
					doc?.setTextColor(miscColorsArray[4]);
					doc?.setFontSize(9);
					setDynamicFont({text: role, weight: 'light', doc});
					currentHeight = displayTextWithWrap({
						align,
						doc,
						isArabic,
						marginX,
						maxWidth: pageWidth,
						pageWidth,
						text: role,
						positionX: marginX,
						positionY: currentHeight,
						prefix: isArabic ? '   •' : '•   ',
						weight: 'light'
					});
				}
			}
			currentHeight += lineHeight - 5;
		}
	};
	const getEducations = async () => {
		if (!data?.educationInformation?.length) return;
		await checkPageSpace({
			increment: lineHeight,
			getNumberOfPage,
			pageHeight,
			pageWidth,
			isArabic,
			marginX,
			logoUrl,
			backgroundUrl,
			marginY,
			doc,
			currentHeight
		});

		addSectionTitle({title: t('education_info')});
		for (const education of data?.educationInformation || []) {
			await checkPageSpace({
				increment: lineHeight,
				getNumberOfPage,
				pageHeight,
				pageWidth,
				isArabic,
				marginX,
				logoUrl,
				backgroundUrl,
				marginY,
				doc,
				currentHeight
			});

			const educationDate = `${formatDate({
				dateString: education?.startDate,
				withDay: false,
				locale
			})} - ${
				education?.currentlyStudying
					? t('present')
					: formatDate({
						dateString: education.endDate,
						withDay: false,
						locale
					})
			}`;
			addTitleWithDate({
				title: `${getValueByKey({key: education?.universityOrSchool, locale})} - ${getValueByKey({key: education?.city, locale})}${t('comma')} ${getValueByKey({key: education?.country, locale})}`,
				date: educationDate
			});
			addSubSectionTitle({
				subTitle: getValueByKey({key: education?.fieldOfStudy, locale})
			});

			await checkPageSpace({
				increment: lineHeight,
				getNumberOfPage,
				pageHeight,
				pageWidth,
				isArabic,
				marginX,
				logoUrl,
				backgroundUrl,
				marginY,
				doc,
				currentHeight
			});

			addSubSectionTitle({
				subTitle: getValueByKey({
					key: education?.educationalQualification,
					locale
				})
			});
			addSubSectionTitle({
				subTitle: `${t('grade')}: ${education?.grade || '-'}/${education?.gradingSystem || '-'}`
			});

			currentHeight += lineHeight - 5;
		}
	};
	const getProjects = async () => {
		if (!data?.projects?.length) return;
		await checkPageSpace({
			increment: lineHeight,
			getNumberOfPage,
			pageHeight,
			pageWidth,
			isArabic,
			marginX,
			logoUrl,
			backgroundUrl,
			marginY,
			doc,
			currentHeight
		});

		addSectionTitle({title: t('projects')});
		for (const project of data?.projects || []) {
			await checkPageSpace({
				increment: lineHeight,
				getNumberOfPage,
				pageHeight,
				pageWidth,
				isArabic,
				marginX,
				logoUrl,
				backgroundUrl,
				marginY,
				doc,
				currentHeight
			});

			setDynamicFont({text: project?.title, doc});
			addTitleWithDate({title: project.title});
			doc?.setFontSize(9);
			doc?.setTextColor(miscColorsArray[4]);
			setDynamicFont({text: project?.description, weight: 'light', doc});
			currentHeight =
				displayTextWithWrap({
					align,
					doc,
					isArabic,
					marginX,
					maxWidth: pageWidth,
					pageWidth,
					text: project.description,
					positionX: marginX,
					positionY: currentHeight,
					weight: 'light'
				}) + 2;
		}
		currentHeight += lineHeight - 7;
	};
	const getCertificates = async () => {
		if (!data?.certificates?.length) return;
		await checkPageSpace({
			increment: lineHeight,
			getNumberOfPage,
			pageHeight,
			pageWidth,
			isArabic,
			marginX,
			logoUrl,
			backgroundUrl,
			marginY,
			doc,
			currentHeight
		});

		addSectionTitle({title: t('certificates')});
		for (const certificate of data?.certificates || []) {
			await checkPageSpace({
				increment: lineHeight,
				getNumberOfPage,
				pageHeight,
				pageWidth,
				isArabic,
				marginX,
				logoUrl,
				backgroundUrl,
				marginY,
				doc,
				currentHeight
			});

			const certificateDate = `${formatDate({
				dateString: certificate?.startDate,
				withDay: false,
				locale
			})} - ${formatDate({
				dateString: certificate?.endDate,
				withDay: false,
				locale
			})}`;
			addTitleWithDate({
				title: `${certificate?.courseTitle} - ${getValueByKey({key: certificate?.city, locale})}${t('comma')} ${getValueByKey({key: certificate?.country, locale})}`,
				date: certificateDate
			});
		}
		currentHeight += lineHeight - 7;
	};
	const getOtherExperience = async () => {
		if (!data?.otherExperiences?.length) return;
		await checkPageSpace({
			increment: lineHeight,
			getNumberOfPage,
			pageHeight,
			pageWidth,
			isArabic,
			marginX,
			logoUrl,
			backgroundUrl,
			marginY,
			doc,
			currentHeight
		});

		addSectionTitle({title: t('other_experiences')});
		for (const experience of data?.otherExperiences || []) {
			await checkPageSpace({
				increment: lineHeight,
				getNumberOfPage,
				pageHeight,
				pageWidth,
				isArabic,
				marginX,
				logoUrl,
				backgroundUrl,
				marginY,
				doc,
				currentHeight
			});
			const experienceDate = `${formatDate({
				dateString: experience?.startDate,
				withDay: false,
				locale
			})} - ${formatDate({
				dateString: experience.endDate,
				withDay: false,
				locale
			})}`;
			addTitleWithDate({
				title: `${experience?.title}${t('comma')} ${experience?.instituteName} - ${getValueByKey({key: experience?.city, locale})}${t('comma')} ${getValueByKey({key: experience?.country, locale})}`,
				date: experienceDate
			});
		}
		currentHeight += lineHeight - 7;
	};
	const getSkillsAndLanguages = async () => {
		const skillItems = (data?.skills || []).map((skill) => ({
			title: getValueByKey({
				key: skill?.skill as ITranslatedEntity,
				locale
			}),
			level: skill?.level,
			positionX: marginX
		}));
		const secondRawSpace = 120;
		const languageItems = (data?.languages || []).map((language) => ({
			title: getValueByKey({
				key: language?.language as ITranslatedEntity,
				locale
			}),
			level: language.level,
			positionX: secondRawSpace
		}));
		//title for skills and languages
		if (skillItems?.length || languageItems?.length) {
			await checkPageSpace({
				increment: lineHeight + 5,
				getNumberOfPage,
				pageHeight,
				pageWidth,
				isArabic,
				marginX,
				logoUrl,
				backgroundUrl,
				marginY,
				doc,
				currentHeight
			});

			doc?.setFontSize(14);
			doc?.setTextColor(miscColorsArray[5]);
			setDynamicFont({text: t('skills'), weight: 'bold', doc});
			const languagesText = t('languages').toLocaleUpperCase();
			const skillsText = t('skills').toLocaleUpperCase();
			if (isArabic) {
				if (languageItems.length) {
					doc?.text(
						languagesText,
						getPositionX({positionX: marginX, pageWidth, isArabic}),
						currentHeight + 5,
						{align}
					);
				}
				if (skillItems.length) {
					doc?.text(
						skillsText,
						getPositionX({
							positionX: secondRawSpace,
							isArabic,
							pageWidth
						}),
						currentHeight + 5,
						{align}
					);
				}
			} else {
				if (skillItems.length) {
					doc?.text(skillsText, marginX, currentHeight + 5);
				}
				if (languageItems.length) {
					doc?.text(languagesText, secondRawSpace, currentHeight + 5);
				}
			}
			currentHeight += lineHeight + 3;
		}
		const maxLength = Math.max(skillItems.length, languageItems.length);
		const pairedItems = Array.from({length: maxLength}, (_, index) => ({
			skill: skillItems[index],
			language: languageItems[index]
		}));
		//loop in the skills and language after adding in one array
		for (const pair of pairedItems || []) {
			await checkPageSpace({
				increment: progressBarConfig.ySpacing,
				getNumberOfPage,
				pageHeight,
				pageWidth,
				isArabic,
				marginX,
				logoUrl,
				backgroundUrl,
				marginY,
				doc,
				currentHeight
			});

			if (pair?.skill) {
				const {title, positionX, level} = pair?.skill || {};
				drawProgressBar({
					positionX,
					level,
					title,
					progressBarConfig,
					align,
					currentHeight,
					isArabic,
					doc,
					setDynamicFont
				});
			}
			if (pair?.language) {
				const {title, positionX, level} = pair?.language || {};
				drawProgressBar({
					positionX,
					level,
					title,
					progressBarConfig,
					align,
					currentHeight,
					isArabic,
					doc,
					setDynamicFont
				});
			}
			currentHeight += progressBarConfig?.ySpacing - 3;
		}
		currentHeight += lineHeight - progressBarConfig?.ySpacing;
	};
	//Page Layout
	await addPageDesign({
		doc,
		pageHeight,
		pageWidth,
		isArabic,
		logoUrl,
		marginX,
		marginY,
		backgroundUrl,
		getNumberOfPage
	});
	//header Section
	await getHeaderSection();
	//AboutSection
	getAboutSection();
	// Personal Information
	getPersonalInformation();
	//Professional Information
	getProfessionalInformation();
	//Other Information
	await getOtherInformation();
	//Work Experience
	await getWorkExperience();
	//Educations
	await getEducations();
	//Projects
	await getProjects();
	//Certificates
	await getCertificates();
	//Other Experience
	await getOtherExperience();
	//Skills and Languages
	await getSkillsAndLanguages();
	addIssueDate({
		doc,
		locale,
		t,
		marginX,
		marginY,
		pageHeight,
		pageWidth,
		isArabic
	});

	return doc?.output('blob');
};
