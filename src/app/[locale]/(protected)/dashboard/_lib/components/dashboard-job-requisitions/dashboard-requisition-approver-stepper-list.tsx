import React from 'react';
import {Box, Group, Stack, Text} from '@mantine/core';
import {useTranslations, useLocale} from 'next-intl';
import {IRequisitionApprover} from '@dashboard/_lib/models/dashboard.interface';
import {formatDaysString} from '@dashboard/_lib/utils/dashboard-job-requisitions.utils';
import {IApproverStepperListProps} from '@dashboard/_lib/models/dashboard-job-requisitions.interface';

const DashboardRequisitionApproverStepperList = ({approvers}: IApproverStepperListProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale();
	const isRtl = locale === 'ar';
	const clipPath = isRtl
		? 'polygon(10% 0, 100% 0, 100% 100%, 10% 100%, 0% 50%)'
		: 'polygon(90% 0, 100% 50%, 90% 100%, 0% 100%, 0% 0%)';

	return (
		<Box px="md" py="xl">
			<Stack gap="sm">
				{approvers.map(({approver: {full_name}, took}: IRequisitionApprover, index: number) => (
					<Box
						key={index}
						bg="primary.3"
						py="xs"
						ps="lg"
						pe="xl"
						w="fit-content"
						mih={45}
						miw={{base: '100%', xs: 450}}
						style={{clipPath}}
					>
						<Group justify="space-between" gap="xl" mih="inherit">
							<Text>
								{full_name} ({t('from')} {t('approver')} {index + 1})
							</Text>
							<Text c="primary">
								{formatDaysString({days: took})} {t('days')}
							</Text>
						</Group>
					</Box>
				))}
			</Stack>
		</Box>
	);
};

export default DashboardRequisitionApproverStepperList;
