import '@mantine/carousel/styles.css';
import '@mantine/charts/styles.css';
import '@mantine/dropzone/styles.css';
import '@mantine/notifications/styles.css';
import 'react-international-phone/style.css';
import './globals.css';
import {DirectionProvider} from '@mantine/core';
import {getMessages} from 'next-intl/server';
import {Formats, NextIntlClientProvider} from 'next-intl';
import {fsAlbert, roboto} from '@public/fonts/fonts';
import React, {JSX} from 'react';
import KbToastTrigger from '@auth/_lib/utils/toast-trigger/toast-trigger';
import FetchAdapters from '@core-adapter/_lib/components/fetch-adapters/fetch-adapters';
import '@mantine/core/styles.css';
import '@core-adapter/_lib/styles/general.css';
import {getDirection} from '@core-adapter/_lib/utils/general';
import {SocketProvider} from '@providers/socket-provider';
import {SettingsProvider} from '@/providers/settings-provider';
import '@mantine/dates/styles.css';
import {Notifications} from '@mantine/notifications';
import {KbAppBroadcastListener} from '@core-adapter/_lib/components/kb-app-broadcast-listener/kb-app-broadcast-listener';

export {generateMetadata} from '@core-adapter/_lib/utils/metadata';

export default async function RootLayout(
	props: Readonly<{
		children: React.ReactNode;
		params: Promise<{locale: string}>;
	}>
): Promise<JSX.Element> {
	const params = await props.params;

	const {locale} = params;

	const {children} = props;

	const messages = await getMessages();
	const nextIntlFormats: Partial<Formats> = {
		dateTime: {
			dayMonthYear: {
				day: 'numeric',
				month: 'long',
				year: 'numeric'
			},
			minuteSecond: {
				hour: 'numeric',
				minute: 'numeric'
			}
		}
	};

	return (
		<html
			lang={locale}
			dir={getDirection({locale})}
			className={`${roboto.className} ${fsAlbert.className}`}
			data-mantine-color-scheme="light"
		>
			<body>
				<NextIntlClientProvider messages={messages} formats={nextIntlFormats}>
					<FetchAdapters>
						<SettingsProvider>
							<KbAppBroadcastListener />
							<DirectionProvider>
								<SocketProvider>
									{children}
									<Notifications w={300} />
									<KbToastTrigger />
								</SocketProvider>
							</DirectionProvider>
						</SettingsProvider>
					</FetchAdapters>
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
