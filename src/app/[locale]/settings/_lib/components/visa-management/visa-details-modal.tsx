'use client';

import {Stack, Flex, useMantineTheme, Center} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconWorld} from '@tabler/icons-react';
import {KbModal} from '@bloovo/web-core/ui';
import {IVisaDetailsModalProps} from '@settings/_lib/models/visa-management.interface';
import VisaManagementItemText from './visa-management-item-text';
import {getVisaDetailsSchema} from '@settings/_lib/utils/visa-management-schema';
import VisaDetailsModalFooter from './visa-details-modal-footer';
import {useLocale} from 'next-intl';
import {VISA_MANAGEMENT_PERMISSIONS} from '../../permissions/settings.visa-management.permissions';

const VisaDetailsModal = ({
	opened,
	onClose,
	visaItem,
	setOpened
}: IVisaDetailsModalProps): React.ReactNode => {
	const t = useTranslations('visa_management');
	const theme = useMantineTheme();
	const locale = useLocale();
	const {visaDetailsFirstSection, visaDetailsSecondSection} =
		getVisaDetailsSchema({t, visaItem, locale});

	return (
		<KbModal
			modalSchema={{
				title: t('visa_details'),
				size: 'md',
				closeIcon: true,
				footer: () => <VisaDetailsModalFooter onClose={onClose} />
			}}
			opened={opened}
			setOpened={setOpened}
			allowedUserTypes={
				VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementSettingsDetails()
					.allowedUserTypes ?? []
			}
			onCloseModal={onClose}
		>
			<Flex wrap={{base: 'nowrap', md: 'wrap'}} align="stretch" w="100%">
				<Stack gap="0" w={{base: 'calc(100% - 123px)', md: '50%'}}>
					{visaDetailsFirstSection.map(({label, value}, index) => (
						<VisaManagementItemText
							key={index}
							label={label}
							value={value}
							isVertical={true}
						/>
					))}
				</Stack>
				<Flex w={{base: 123, md: '50%'}} h="100%" justify="center">
					<Center bg="primary.1" w={123} h={125} bdrs="md">
						<IconWorld size={80} color={theme.colors.primary[5]} />
					</Center>
				</Flex>
			</Flex>
			<Flex>
				<Stack gap="0" w="100%">
					{visaDetailsSecondSection.map(({label, value}, index) => (
						<VisaManagementItemText
							key={index}
							label={label}
							value={value}
							isVertical={true}
						/>
					))}
				</Stack>
			</Flex>
		</KbModal>
	);
};

export default VisaDetailsModal;
