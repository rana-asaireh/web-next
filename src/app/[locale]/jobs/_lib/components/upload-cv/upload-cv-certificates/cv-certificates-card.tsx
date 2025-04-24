'use client';

import {formatDate} from '@core/utils/time';

import {Card, Flex, GridCol, Group, Text, Title} from '@mantine/core';
import {IconEye, IconPencilMinus, IconTrash} from '@tabler/icons-react';
import {ReactNode} from 'react';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {infoColorsArray, LAYOUT_COLORS} from '@/core/ui/theme/constants';
import JbCardActionButton from '@/core/ui/components/jb-card-action-button/jb-card-action-button';
import {useLocale, useTranslations} from 'next-intl';
import useCvCertificate from '../hooks/use-cv-certificate';
import JbModal from '@/core/ui/components/jb-modal/jb-modal';
import {useDisclosure} from '@mantine/hooks';

const CvCertificatesCard = ({
	index,
	certificate,
	methods,
	remove,
	openEdit
}: {
	index: number;
	certificate: FieldValues;
	methods: UseFormReturn;
	remove: (index: number) => void;
	openEdit: (index: number, certificate: FieldValues) => void;
}): ReactNode => {
	const locale = useLocale();
	const t = useTranslations('upload_cv');
	const [opened, {open: openDeleteDialog, close: closeDeleteDialog}] =
		useDisclosure();

	const {openCertificateUrl, loadingViewCertificate} = useCvCertificate({
		methods
	});

	return (
		<>
			<GridCol span={{sm: 6}}>
				<Card bg={infoColorsArray[0]} my="sm">
					<Flex justify="space-between">
						<Title size="sm">{certificate.courseTitle}</Title>
						<Group gap="sm" wrap="nowrap">
							<JbCardActionButton
								color={LAYOUT_COLORS.HEADING}
								icon={IconEye}
								onClick={() =>
									openCertificateUrl({
										certificateId: certificate.certificate
									})
								}
								loading={loadingViewCertificate}
							/>
							<JbCardActionButton
								color={LAYOUT_COLORS.HEADING}
								icon={IconPencilMinus}
								onClick={() => openEdit(index, certificate)}
							/>
							<JbCardActionButton
								color={LAYOUT_COLORS.DANGER_COLOR}
								icon={IconTrash}
								onClick={openDeleteDialog}
							/>
						</Group>
					</Flex>
					<Text size="sm" c="misc.4">
						{formatDate({
							dateString: certificate.startDate,
							withDay: false,
							format: {
								day: 'numeric',
								month: 'long',
								year: 'numeric'
							},
							locale
						})}
						{' - '}
						{formatDate({
							dateString: certificate.endDate,
							withDay: false,
							format: {
								day: 'numeric',
								month: 'long',
								year: 'numeric'
							},
							locale
						})}
					</Text>
				</Card>
			</GridCol>
			<JbModal
				modalSchema={{
					size: 'sm',
					growSubmitButtons: true,
					submitLabel: t('submit'),
					title: t('delete_title'),
					closeLabel: t('cancel'),
					type: 'danger'
				}}
				opened={opened}
				setOpened={closeDeleteDialog}
				onSubmitClick={() => remove(index)}
			>
				<Text>{t('delete_content')}</Text>
			</JbModal>
		</>
	);
};

export default CvCertificatesCard;
