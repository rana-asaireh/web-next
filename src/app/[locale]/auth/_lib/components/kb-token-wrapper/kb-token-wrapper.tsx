import {Box, LoadingOverlay, Text} from '@mantine/core';
import {ReactNode, useEffect} from 'react';
import {useConfirmEmail} from '@auth/_lib/hooks/use-confirm-email';
import {useSearchParams} from 'next/navigation';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {KbBlockquoteMessage} from '@bloovo/web-core/ui';

const KbTokenWrapper = ({
	t,
	children
}: {
	t: ITranslateFunction;
	children: ReactNode;
}): ReactNode => {
	const confirmationToken = useSearchParams()?.get('token');
	const {
		loading: confirmEmailLoading,
		apiFeedback,
		confirmEmailWithToken
	} = useConfirmEmail();

	useEffect(() => {
		if (confirmationToken) {
			confirmEmailWithToken({t, token: confirmationToken});
		}
	}, []);

	return (
		<>
			{apiFeedback && (
				<Box mb="lg">
					<KbBlockquoteMessage
						color={
							apiFeedback?.type === 'error'
								? 'danger.3'
								: 'success.3'
						}
					>
						<Text
							c={
								apiFeedback?.type === 'error'
									? 'danger.5'
									: 'success.5'
							}
						>
							{apiFeedback?.message}
						</Text>
					</KbBlockquoteMessage>
				</Box>
			)}

			<Box pos="relative">
				<LoadingOverlay
					visible={confirmEmailLoading}
					zIndex={1000}
					overlayProps={{radius: 'sm', blur: 2}}
				/>
				{children}
			</Box>
		</>
	);
};

export default KbTokenWrapper;
