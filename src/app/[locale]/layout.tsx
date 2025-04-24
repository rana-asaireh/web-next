import '@mantine/core/styles.css';
import '@mantine/carousel/styles.css';
import './globals.css';
import '@core/ui/theme/styles/general.css';
import {MantineProvider, DirectionProvider} from '@mantine/core';
import {getMessages} from 'next-intl/server';
import {Formats, NextIntlClientProvider} from 'next-intl';
import {theme} from '@core/ui/theme/mantine-theme';
import {fsAlbert, roboto} from '@public/fonts/fonts';
import {getDirection} from '@/core/utils/general';
import {Notifications} from '@mantine/notifications';
import '@mantine/notifications/styles.css';
import '@mantine/charts/styles.css';
import {JSX} from 'react';
import JbToastTrigger from '@/core/ui/components/jb-toast-trigger/jb-toast-trigger';
import {UserProvider} from '@core/context/current-user-provider';

export {generateMetadata} from '@/core/utils/metadata';

export default async function RootLayout(
	props: Readonly<{
		children: React.ReactNode;
		params: {locale: string};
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
				<NextIntlClientProvider
					messages={messages}
					formats={nextIntlFormats}
				>
					<DirectionProvider>
						<MantineProvider theme={theme} forceColorScheme="light">
							<UserProvider>
								{children}
								<Notifications />
								<JbToastTrigger />
							</UserProvider>
						</MantineProvider>
					</DirectionProvider>
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
