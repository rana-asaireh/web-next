import {LanguagesAbbreviations} from '@/core/models/translation.interface';
import JbCardActionButton from '@/core/ui/components/jb-card-action-button/jb-card-action-button';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {formatDateTime} from '@/core/utils/time';
import {Flex, Group, Stack, Text, Title} from '@mantine/core';
import {IconDownload} from '@tabler/icons-react';
import {useLocale, useTranslations} from 'next-intl';
import {IDocument} from './models/document';
import {downloadFile, getStreamableFileUrl} from '@/core/utils/files';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';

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
				<Title order={6} fz="md">
					{fileName}
				</Title>
				<Group gap={0}>
					<Text c={LAYOUT_COLORS.SUB_HEADING} fz="sm">
						{t('uploaded_by')}:
					</Text>
					<Text c={LAYOUT_COLORS.HEADING} px="xs" fw="bold" fz="sm">
						{(documentCreatedBy?.companyName ||
							documentCreatedBy?.fullName) +
							' - ' +
							t(documentCreatedBy?.type)}
					</Text>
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
			<JbCardActionButton
				color={LAYOUT_COLORS.HEADING}
				icon={IconDownload}
				permissions={[USER_PERMISSIONS.DOWNLOAD_DOCUMENTS]}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
				onClick={handleDownloadDocument}
			/>
		</Flex>
	);
};

export default HiringProcessDocument;
