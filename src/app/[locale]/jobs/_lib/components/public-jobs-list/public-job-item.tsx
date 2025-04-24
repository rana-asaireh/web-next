import JbButton from '@/core/ui/components/jb-button/jb-button';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {Text, Stack, Flex, Box, Avatar, Tooltip} from '@mantine/core';
import {IconBuildingSkyscraper} from '@tabler/icons-react';
import {useLocale, useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {IFormattedLandingJobItem} from '@jobs/_lib/models/landing-job-item.interface';
import {formatDate} from '@core/utils/time';
import JbLink from '@/core/ui/components/jb-link/jb-link';
import {isMobileDevice} from '@core/utils/general';
import {JOBS_DETAILS_APP_LINK} from '@public-module/_lib/constants/constant';
import {useLineClampBasedOnScreenSize} from '@hooks/use-line-clamp-based-on-screen-size';

const PublicJobItem = ({
	publicJobItem,
	withTooltip = true,
	breakPointLineClampCompanyName
}: {
	publicJobItem: IFormattedLandingJobItem;
	withTooltip?: boolean;
	breakPointLineClampCompanyName?: string;
}): ReactNode => {
	const {
		city,
		companyName,
		country,
		jobTitle,
		publishedDate,
		companyLogo,
		_id
	} = publicJobItem;
	const t = useTranslations('jobs');
	const locale = useLocale();
	const {isMobile} = isMobileDevice();
	const lineClamp = useLineClampBasedOnScreenSize({
		breakPoint: breakPointLineClampCompanyName
	});

	return (
		<>
			<Flex justify="space-between" gap="sm" align="center">
				<>
					{companyLogo ? (
						<Avatar
							size={65}
							alt="Company Logo"
							radius="sm"
							p="xs"
							className="border-solid-light"
							src={companyLogo}
							classNames={{
								image: 'image-fit-contain'
							}}
						/>
					) : (
						<Avatar size={65} radius="sm" alt="user">
							<IconBuildingSkyscraper size={38} />
						</Avatar>
					)}
				</>
			</Flex>

			<Stack gap="xs" mt="md">
				<Text size="lg" fw="bold">
					{jobTitle}
				</Text>
				<Tooltip label={companyName} disabled={!withTooltip}>
					<Text w="fit-content" size="sm" lineClamp={lineClamp}>
						{companyName}
					</Text>
				</Tooltip>
				<Flex c={LAYOUT_COLORS.SUB_HEADING}>
					<Text size="sm">{`${city}${t('comma')} ${country}`}</Text>
				</Flex>
				<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
					{formatDate({
						dateString: publishedDate,
						locale
					})}
				</Text>
			</Stack>
			{isMobile && (
				<Box
					w="max-content"
					mt="md"
					display={{xs: 'block', md: 'none'}}
				>
					<JbLink
						href={`${JOBS_DETAILS_APP_LINK}${_id}`}
						target="_blank"
					>
						<JbButton
							schema={{
								label: t('view_apply'),
								size: 'md'
							}}
						/>
					</JbLink>
				</Box>
			)}
		</>
	);
};

export default PublicJobItem;
