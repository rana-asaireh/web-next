import React from 'react';
import {Box, Group, ScrollArea, Text} from '@mantine/core';
import {useTranslations, useLocale} from 'next-intl';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {IRequisitionApprover} from '@dashboard/_lib/models/dashboard.interface';
import {formatDaysString, getStepperArrowClipPath} from '@dashboard/_lib/utils/dashboard-job-requisitions';
import {IApproverStepperListProps} from '@dashboard/_lib/models/dashboard-job-requisitions.interface';

const DashboardRequisitionApproverStepperList = ({approvers}: IApproverStepperListProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale();
	const isRtl = locale === 'ar';

	return (
		<Box px="md" py="xl">
			<ScrollArea offsetScrollbars scrollbarSize={6} type="always">
				<Group gap={0} wrap="nowrap">
					{approvers.map(({approver: {full_name}, took}: IRequisitionApprover, index: number) => (
						<Box
							key={index}
							bg="primary.3"
							py="xs"
							ps={index === 0 ? 'lg' : 60}
							pe="xl"
							w="fit-content"
							mih={45}
							miw={450}
							ms={index === 0 ? 0 : -30}
							style={{clipPath: getStepperArrowClipPath({isRtl, index})}}
						>
							<Group justify="space-between" gap="xl" mih="inherit">
								<KbTruncatedText
									textSchema={{w: '60%'}}
									tooltipText={`${full_name} (${t('from')} ${t('approver')} ${index + 1})`}
								>
									{full_name} ({t('from')} {t('approver')} {index + 1})
								</KbTruncatedText>
								<Text c="primary">
									{formatDaysString({days: took})} {t('days')}
								</Text>
							</Group>
						</Box>
					))}
				</Group>
			</ScrollArea>
		</Box>
	);
};

export default DashboardRequisitionApproverStepperList;
