'use client';

import {Divider, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import React, {ReactNode} from 'react';
import {Group, Flex, Stack} from '@mantine/core';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {formatDate} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {ISubscriptionExpiry} from '@system-admin/_lib/models/subscription-expiry.interface';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SUBSCRIPTION_EXPIRY_PERMISSIONS} from '@theme/permissions/subscription-expiry.permission';
import {useCurrentUserContext} from '@providers/current-user-provider';
import KbCutoutCard from '@theme/_lib/components/kb-cutout-card/kb-cutout-card';
import dayjs from 'dayjs';
import {KbTruncatedText} from '@bloovo/web-core/ui';

export const getDaysDifference = ({endDate}: {endDate: string}): number => {
	const targetDay = dayjs(endDate).startOf('day');
	const today = dayjs().startOf('day');

	return targetDay.diff(today, 'day');
};
const SubscriptionExpiry = (): ReactNode => {
	const locale = useLocale();
	const t = useTranslations('settings');
	const {settings: websiteSettings} = useWebsiteSettings();
	const {userFullData: user} = useCurrentUserContext();
	const subscriptionExpiryData = (websiteSettings?.subscription_expiry as ISubscriptionExpiry) || {};

	return (
		<KbProtected
			{...SUBSCRIPTION_EXPIRY_PERMISSIONS.canViewSubscriptionExpiry({
				user,
				websiteSettings
			})}
		>
			<Flex
				justify="flex-start"
				direction={{base: 'column', md: 'row'}}
				align={{base: 'start', md: 'center'}}
				gap="md"
			>
				<KbCutoutCard>
					<Stack p={'sm'} gap={0}>
						<Text fw="bold" size="sm">
							{t('subscription_details')}
						</Text>

						<Divider w="123px" m={2} />

						<Group gap="xs">
							<Text size="xs">{t('start_date')}:</Text>
							<Text size="xs" c="dimmed">
								{formatDate({
									dateString: subscriptionExpiryData?.start_date,
									locale: locale as LanguagesAbbreviations
								})}
							</Text>
						</Group>

						<Flex wrap="nowrap" gap="xs">
							<Text size="xs">{t('expiry_date')}:</Text>
							<Text size="xs" c="dimmed">
								{formatDate({
									dateString: subscriptionExpiryData?.end_date,
									locale: locale as LanguagesAbbreviations
								})}
							</Text>

							<Text size="xs">
								(
								<Text component="span" c="red">
									{t('value_days_remaining', {
										value: getDaysDifference({endDate: subscriptionExpiryData?.end_date})
									})}
								</Text>
								)
							</Text>
						</Flex>
					</Stack>
				</KbCutoutCard>

				{/* ===== Account Manager ===== */}
				<Stack gap={0}>
					<Text fw="bold" size="sm">
						{t('account_manager')}
					</Text>
					<KbTruncatedText
						textSchema={{maw: 370, size: 'xs', c: 'dimmed'}}
						tooltipText={subscriptionExpiryData?.account_manager?.name}
					>
						{subscriptionExpiryData?.account_manager?.name}
					</KbTruncatedText>
					<Flex>
						<Flex wrap="nowrap" gap="xs">
							<Text size="xs">{t('mob')}:</Text>
							<Text size="xs" c="dimmed">
								{subscriptionExpiryData?.account_manager?.phone}
							</Text>
						</Flex>

						<Text size="xs" px={2}>
							|
						</Text>

						<Flex wrap="nowrap" gap="xs">
							<Text size="xs">{t('email')}:</Text>
							<KbTruncatedText
								textSchema={{maw: 210, size: 'xs', c: 'dimmed'}}
								tooltipText={subscriptionExpiryData?.account_manager?.email}
							>
								{subscriptionExpiryData?.account_manager?.email}
							</KbTruncatedText>
						</Flex>
					</Flex>
				</Stack>
			</Flex>
		</KbProtected>
	);
};

export default SubscriptionExpiry;
