import {ActionIcon} from '@mantine/core';
import {IconRefresh} from '@tabler/icons-react';
import {useRouter, useSearchParams} from 'next/navigation';
import {useFormContext} from 'react-hook-form';
import {resetQueryParams} from '@core/ui/components/jb-primary-filter/hooks/use-update-query-params';
import {IconSizeValues} from '@core/ui/theme/constants';
import {IResetConfig} from './models/top-search-primary-input.interface';
import {revalidateByExactMatchApiKeys} from '@/core/utils/swr';

const TopSearchReset = ({
	resetConfig = {canReset: true}
}: {
	resetConfig?: IResetConfig;
}): React.ReactNode => {
	const router = useRouter();
	const params = useSearchParams();
	const {reset} = useFormContext();
	const keysToRevalidateAfterReset = resetConfig?.keysToRevalidate;

	const handleResetSearchQuery = async (): Promise<void> => {
		if (keysToRevalidateAfterReset?.length && !!params.toString()) {
			await revalidateByExactMatchApiKeys({
				keysToRevalidate: keysToRevalidateAfterReset as string[]
			});
		}
		if (resetConfig?.canReset) {
			resetQueryParams({router, reset});
		} else {
			router.push(resetConfig?.redirectionPath || '/');
		}
	};

	return (
		<ActionIcon size="md" onClick={handleResetSearchQuery}>
			<IconRefresh stroke={1.5} color="#fff" size={IconSizeValues.lg} />
		</ActionIcon>
	);
};

export default TopSearchReset;
