import {Box, Card, Divider, Flex, Stack, Title} from '@mantine/core';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {useTranslations} from 'next-intl';
import {IconDownload} from '@tabler/icons-react';
import useDocuments from './hooks/use-documents';
import useDownloadDocuments from './hooks/use-download-documents';
import JbNoResult from '@/core/ui/components/jb-no-result-found/jb-no-result';
import HiringProcessDocument from './hiring-process-document';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import HiringProcessDocumentsLoading from './hiring-process-documents-loading';
import {USER_TYPE} from '@/core/constants/general';

const HiringProcessDocuments = (): React.ReactNode => {
	const t = useTranslations('documents');
	const {data, isLoading: documentsListLoading} = useDocuments({});
	const {isLoading, setStartDownload} = useDownloadDocuments({t});
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return (
		<Card shadow="sm" radius="sm" p={0}>
			<Stack mb="sm">
				<Box px="md" pt="md">
					<Title order={6} fz="md">
						{t('all_documents')}
					</Title>
					<Divider mt="md" />
				</Box>
				{documentsListLoading && <HiringProcessDocumentsLoading />}
				{!data?.length && (
					<Box h={300}>
						<JbNoResult label={t('no_result_found')} />
					</Box>
				)}
				{data?.map((document, index) => {
					return (
						<Box px="md" key={index}>
							<HiringProcessDocument document={document} />
							{index != data?.length - 1 && <Divider mt="md" />}
						</Box>
					);
				})}
			</Stack>
			{(hasPermission({
				requiredPermissions: [USER_PERMISSIONS.DOWNLOAD_DOCUMENTS]
			}) ||
				isAllowedUserTypeToPerformAction({
					userTypes: [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]
				})) && (
				<>
					<Divider my="md" />
					<Flex justify="flex-end" px="md" pb="md">
						<JbButton
							schema={{
								label: t('download_all'),
								variant: 'filled',
								fullWidth: false,
								loading: isLoading,
								disabled: !data?.length,
								leftSection: <IconDownload />
							}}
							onClick={() => setStartDownload(true)}
						/>
					</Flex>
				</>
			)}
		</Card>
	);
};

export default HiringProcessDocuments;
