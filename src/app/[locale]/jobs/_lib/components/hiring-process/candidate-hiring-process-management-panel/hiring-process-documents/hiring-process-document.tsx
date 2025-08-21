import {Flex, Group, Stack, Text, Title} from '@mantine/core';
import {IconDownload} from '@tabler/icons-react';
import {useLocale, useTranslations} from 'next-intl';
import {IDocument} from './models/document';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import ReviewerNameTitle from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/reviewer-name-title';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {
	getStreamableFileUrl,
	downloadFile,
	getFieldTranslation,
	formatDateTime
} from '@bloovo/web-core/utils';
import {KbCardActionButton, TranslationDetails} from '@bloovo/web-core/ui';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';

const HiringProcessDocument = ({
	document
}: {
	document: IDocument;
}): React.ReactNode => {
	const t = useTranslations('documents');
	const locale = useLocale();
	const documentCreatedBy = document?.createdBy;
	const fileName = document?.document?.fileDetails?.name;

	const handleDownloadDocument = () => {
		const fileUrl = getStreamableFileUrl({id: document?.document._id});
		if (fileUrl) {
			downloadFile({
				fileUrl: fileUrl as string,
				fileName
			});
		}
	};

	return (
		<Flex>
			<Stack w="100%" gap="xs">
				<Title order={6} fz="14">
					{fileName}
				</Title>
				<Group gap="xs" align="center">
					<Text c={LAYOUT_COLORS.SUB_HEADING} fz="sm" mr="xs">
						{t('uploaded_by')}:
					</Text>
					<ReviewerNameTitle
						primaryName={
							getFieldTranslation({
								locale,
								field: documentCreatedBy,
								translationKey:
									'companyName' as keyof TranslationDetails
							}) || documentCreatedBy?.fullName
						}
						secondaryInfo={t(documentCreatedBy?.type)}
					/>
				</Group>
				<Group gap={0}>
					<Text c={LAYOUT_COLORS.SUB_HEADING} fz="sm">
						{t('uploaded_on')}
					</Text>
					<Text c={LAYOUT_COLORS.SUB_HEADING} px="xs" fz="sm">
						{formatDateTime({
							date: new Date(document?.createdAt),
							locale: locale as LanguagesAbbreviations
						})}
					</Text>
				</Group>
			</Stack>
			<KbProtectedButton
				requiredPermissions={[
					USER_PERMISSIONS.JOB_OFFER_VIEW_UPLOADED_DOCUMENTS
				]}
				allowedUserTypes={[USER_TYPE.ADMIN]}
			>
				<KbCardActionButton
					color={LAYOUT_COLORS.HEADING}
					icon={IconDownload}
					onClick={handleDownloadDocument}
				/>
			</KbProtectedButton>
		</Flex>
	);
};

export default HiringProcessDocument;
